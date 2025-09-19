function getFormattedDate(dateObject) {
    if (!(dateObject instanceof Date) || dateObject.getTime() !== dateObject.getTime()) {
        return "Invalid Date";
    }
    const day = String(dateObject.getDate()).padStart(2, '0');
    const month = String(dateObject.getMonth() + 1).padStart(2, '0');
    const year = dateObject.getFullYear();
    const hours = String(dateObject.getHours()).padStart(2, '0');
    const minutes = String(dateObject.getMinutes()).padStart(2, '0');
    const weekdays = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const weekday = weekdays[dateObject.getDay()];
    return `${day}.${month}.${year} ${hours}:${minutes} ${weekday}`;
}
