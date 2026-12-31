import fs from 'node:fs';
import path from 'node:path';

/**
 * Google Drive folder URLs per resource category.
 * Add new folders or upload new PDFs/Docs to these folders, then run `npm run sync-notes`.
 */
export const DRIVE_FOLDERS = {
	'Selenium WebDriver': 'https://drive.google.com/drive/folders/1pO8tK3CsWOwGGPMgSzqnhIP6DiwauEJs',
	Playwright: 'https://drive.google.com/drive/folders/1t9jUMFWnBoT4twKnhpsm4D2yP3z_AOgx',
	'Manual Testing': 'https://drive.google.com/drive/folders/1ESEeee7rwCCG70HiZMybiOSxOYOfPuza',
	Java: 'https://drive.google.com/drive/folders/1R7ExxIcYARMmn3jCZZVe_uQbEaYMgogp',
	'API Testing': 'https://drive.google.com/drive/folders/1DFp2qbkmcTQVsQ1Q6dWlvO6p2-B2SMiV',
};

const API_KEY = process.env.GOOGLE_DRIVE_API_KEY || 'AIzaSyAl7hrdQ9JOQsq6aeB2Oj1_7gVBm9uqdPc';
const RESOURCES_PATH = path.resolve('src/data/resources.json');

function extractFolderId(folderUrl) {
	const match = folderUrl.match(/\/folders\/([a-zA-Z0-9_-]+)/);
	if (!match) {
		throw new Error(`Invalid Google Drive folder URL: ${folderUrl}`);
	}
	return match[1];
}

function extractDriveFileId(url) {
	const match = url.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
	return match ? match[1] : null;
}

function normalizeKey(value) {
	return value
		.replace(/\.pdf$/i, '')
		.toLowerCase()
		.replace(/[^a-z0-9]/g, '');
}

function formatCleanTitle(rawName) {
	return rawName
		.replace(/\.pdf$/i, '')
		.replace(/_/g, ' ')
		.replace(/\s+/g, ' ')
		.trim();
}

function getSourceType(file) {
	if (file.mimeType === 'application/vnd.google-apps.document') {
		return 'google-doc';
	}
	if (file.mimeType === 'application/pdf' || /\.pdf$/i.test(file.name)) {
		return 'google-drive';
	}
	return null;
}

async function fetchFolderFiles(folderId) {
	const files = [];
	let pageToken = '';

	do {
		const params = new URLSearchParams({
			q: `'${folderId}' in parents and trashed=false`,
			key: API_KEY,
			fields: 'nextPageToken,files(id,name,mimeType)',
			pageSize: '1000',
			orderBy: 'name',
		});
		if (pageToken) {
			params.set('pageToken', pageToken);
		}

		const res = await fetch(`https://www.googleapis.com/drive/v3/files?${params.toString()}`);
		if (!res.ok) {
			const detail = await res.text();
			throw new Error(`Google Drive API error (${res.status}) for folder ${folderId}: ${detail}`);
		}
		const data = await res.json();
		if (Array.isArray(data.files)) {
			files.push(...data.files);
		}
		pageToken = data.nextPageToken || '';
	} while (pageToken);

	return files;
}

async function main() {
	const existing = fs.existsSync(RESOURCES_PATH)
		? JSON.parse(fs.readFileSync(RESOURCES_PATH, 'utf8'))
		: [];

	const seenDriveIds = new Set();
	const seenUrls = new Set();
	const seenLocalKeys = new Set();
	const seenCategoryTitleKeys = new Set();

	for (const item of existing) {
		seenUrls.add(item.url);
		const driveId = extractDriveFileId(item.url);
		if (driveId) {
			seenDriveIds.add(driveId);
		}
		if (item.sourceType === 'local') {
			seenLocalKeys.add(normalizeKey(path.basename(item.url)));
			seenLocalKeys.add(normalizeKey(item.title));
		}
		seenCategoryTitleKeys.add(`${item.category}::${normalizeKey(item.title)}`);
	}

	const added = [];

	for (const [category, folderUrl] of Object.entries(DRIVE_FOLDERS)) {
		const folderId = extractFolderId(folderUrl);
		const files = await fetchFolderFiles(folderId);

		for (const file of files) {
			const sourceType = getSourceType(file);
			if (!sourceType) continue;

			const driveUrl = `https://drive.google.com/file/d/${file.id}/view?usp=sharing`;
			const cleanTitle = formatCleanTitle(file.name);
			const fileKey = normalizeKey(file.name);
			const titleKey = normalizeKey(cleanTitle);

			if (seenDriveIds.has(file.id) || seenUrls.has(driveUrl)) {
				continue;
			}
			if (seenLocalKeys.has(fileKey) || seenLocalKeys.has(titleKey)) {
				continue;
			}
			if (seenCategoryTitleKeys.has(`${category}::${titleKey}`)) {
				continue;
			}

			const entry = {
				title: cleanTitle,
				category,
				url: driveUrl,
				sourceType,
			};

			existing.push(entry);
			added.push(entry);

			seenDriveIds.add(file.id);
			seenUrls.add(driveUrl);
			seenCategoryTitleKeys.add(`${category}::${titleKey}`);
		}
	}

	if (added.length > 0) {
		fs.writeFileSync(RESOURCES_PATH, `${JSON.stringify(existing, null, 2)}\n`, 'utf8');
	}

	console.log(`Synced Drive folders. Added ${added.length} new item(s). Total resources: ${existing.length}.`);
	if (added.length > 0) {
		for (const item of added) {
			console.log(`  + [${item.category}] (${item.sourceType}) ${item.title}`);
		}
	}
}

main().catch((err) => {
	console.error(err.message);
	process.exit(1);
});
