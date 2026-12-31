---
title: Mastering Static and Dynamic Web Tables in Selenium WebDriver (Java)
description: "Automate static and dynamic HTML web tables in Selenium WebDriver with Java: count rows and columns, extract cell data, and handle pagination."
pubDate: 2025-06-13T14:01:40Z
updatedDate: 2025-06-13T14:32:15Z
category: Selenium WebDriver
tags:
  - Selenium
  - Java
  - Web Tables
  - XPath
  - WebDriver
slug: mastering-static-and-dynamic-web-tables-in-selenium-webdriver-java
---

Web tables are one of the most important elements in UI testing — whether you're validating product listings, employee records, or transaction summaries.

In this comprehensive guide, you'll learn **how to automate web tables using Selenium WebDriver (Java)** — including **static tables, dynamic tables, cell extraction, and pagination**.

---

## 🧠 Understanding Web Tables

HTML tables are structured like this:

```html
<table>
  <thead>
    <tr><th>Header 1</th><th>Header 2</th></tr>
  </thead>
  <tbody>
    <tr><td>Row 1 Col 1</td><td>Row 1 Col 2</td></tr>
    <tr><td>Row 2 Col 1</td><td>Row 2 Col 2</td></tr>
  </tbody>
</table>
```

---

## 🟩 1. Handling Static Tables in Selenium

Let’s assume we have this HTML table:

```html
<table id="employeeTable">
  <tr><th>Name</th><th>Role</th></tr>
  <tr><td>John</td><td>QA Engineer</td></tr>
  <tr><td>Sara</td><td>Developer</td></tr>
  <tr><td>Mike</td><td>Manager</td></tr>
</table>
```

---

### ✅ 1.1 Get **Total Row Count**

```java
List<WebElement> rows = driver.findElements(By.xpath("//table[@id='employeeTable']/tr"));
System.out.println("Total Rows: " + rows.size());
```

---

### ✅ 1.2 Get **Total Column Count**

```java
List<WebElement> cols = driver.findElements(By.xpath("//table[@id='employeeTable']/tr[1]/th"));
System.out.println("Total Columns: " + cols.size());
```

---

### ✅ 1.3 Get **All Table Data**

```java
for (int i = 2; i <= rows.size(); i++) {
    for (int j = 1; j <= cols.size(); j++) {
        String cell = driver.findElement(By.xpath("//table[@id='employeeTable']/tr[" + i + "]/td[" + j + "]")).getText();
        System.out.print(cell + " | ");
    }
    System.out.println();
}
```

---

### ✅ 1.4 Get **Data from a Specific Row (e.g., 2nd row)**

```java
List<WebElement> row2 = driver.findElements(By.xpath("//table[@id='employeeTable']/tr[3]/td"));
for (WebElement cell : row2) {
    System.out.println(cell.getText());
}
```

---

### ✅ 1.5 Get **Data from a Specific Column (e.g., Role Column)**

```java
List<WebElement> roles = driver.findElements(By.xpath("//table[@id='employeeTable']/tr/td[2]"));
for (WebElement role : roles) {
    System.out.println(role.getText());
}
```

---

### ✅ 1.6 Get **Specific Cell Data** (e.g., Row 3, Column 1)

```java
String specificData = driver.findElement(By.xpath("//table[@id='employeeTable']/tr[4]/td[1]")).getText();
System.out.println("Row 3, Column 1: " + specificData);
```

---

### ✅ 1.7 Count **Total Cells in Table**

```java
List<WebElement> allCells = driver.findElements(By.xpath("//table[@id='employeeTable']//td"));
System.out.println("Total Cells: " + allCells.size());
```

---

## 🟨 2. Handling Dynamic Tables in Selenium

Dynamic tables are rendered via JavaScript or AJAX. Example structure:

```html
<table id="productTable">
  <tbody>
    <tr><td>TV</td><td>1200</td></tr>
    <tr><td>Laptop</td><td>2200</td></tr>
  </tbody>
</table>
```

---

### ✅ 2.1 Extract Rows from Dynamic Table

```java
WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(10));
List<WebElement> rows = wait.until(ExpectedConditions.visibilityOfAllElementsLocatedBy(
    By.cssSelector("#productTable tbody tr")
));

for (WebElement row : rows) {
    List<WebElement> cells = row.findElements(By.tagName("td"));
    for (WebElement cell : cells) {
        System.out.print(cell.getText() + " | ");
    }
    System.out.println();
}
```

---

### ✅ 2.2 Find and Click on Row by Cell Value

```java
for (WebElement row : rows) {
    if (row.getText().contains("Laptop")) {
        row.click();
        break;
    }
}
```

---

### ✅ 2.3 Handling **Pagination**

```java
boolean found = false;

while (!found) {
    List<WebElement> rows = driver.findElements(By.cssSelector("table#data tbody tr"));
    for (WebElement row : rows) {
        if (row.getText().contains("Mike")) {
            row.findElement(By.cssSelector("button.view")).click();
            found = true;
            break;
        }
    }

    if (!found) {
        WebElement nextBtn = driver.findElement(By.id("nextPage"));
        if (nextBtn.isEnabled()) {
            nextBtn.click();
        } else {
            break; // No more pages
        }
    }
}
```

---

## 🧠 Summary Table

| Scenario | Static Table | Dynamic Table |
| --- | --- | --- |
| Row Count | Use `tr` tags directly | Use `tbody tr`, wait for visibility |
| Column Count | Use first row `th`/`td` | Similar, but may vary on each load |
| Specific Cell Data | Use XPath by index | Same approach with waits |
| Entire Table Extraction | Loop through rows/columns | Loop with wait and condition checks |
| Pagination Handling | Usually not required | Requires looping and "Next" click |
| Tools Required | Selenium WebDriver | WebDriver + WebDriverWait |

---

## 🏁 Final Thoughts

Web tables are rich in data and functionality. With Selenium, you can:

- Validate data
- Trigger UI actions from rows
- Interact with filters, sorters, and paginators

🧪 Always inspect the DOM structure before writing locators, and use **explicit waits** when dealing with dynamic tables.
