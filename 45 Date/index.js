// JAVASCRIPT DATE OBJECTS

// A Date object stores a specific point in time (date + time).
// Date objects can be read, changed, and formatted.


// 1. CREATING A DATE OBJECT FOR THE CURRENT DATE AND TIME

const date = new Date();

const year = date.getFullYear();        // 4-digit year (e.g., 2026)
const month = date.getMonth();          // Month index: 0 = January, 11 = December
const dayOfMonth = date.getDate();      // Day of the month (1-31)
const dayOfWeek = date.getDay();        // Day of the week: 0 = Sunday, 6 = Saturday
const hour = date.getHours();           // Hour in 24-hour format (0-23)
const minute = date.getMinutes();       // Minutes (0-59)
const second = date.getSeconds();       // Seconds (0-59)
const milliseconds = date.getMilliseconds(); // Milliseconds (0-999)

console.log(date);          // Full date object
console.log(year);
console.log(month);         // Remember: months start at 0!
console.log(dayOfMonth);
console.log(dayOfWeek);
console.log(hour);
console.log(minute);
console.log(second);
console.log(milliseconds);

// Argument order:
// new Date(year, month, day, hour, minute, second, millisecond)

// Note: month is zero-based (0 = January), so 0 below means January
const customDate = new Date(2019, 0, 17, 3, 4, 5);

console.log(customDate);    // January 17, 2019 at 03:04:05
