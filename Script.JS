
function ShowTime() {
    var date = new Date();

    // Get time
    var h = date.getHours();
    var m = date.getMinutes();
    var s = date.getSeconds();
    var session = "AM";

    if (h >= 12) {
        session = "PM";
    }

    if (h > 12) {
        h = h - 12;
    }

    if (h == 0) {
        h = 12;
    }

    h = (h < 10) ? "0" + h : h;
    m = (m < 10) ? "0" + m : m;
    s = (s < 10) ? "0" + s : s;

    var time = h + ":" + m + ":" + s + " " + session;

    // Get day, date, month and year
    var day = date.toLocaleDateString("en-US", {
        weekday: "long"
    });

    var dayNumber = date.getDate();

    var month = date.toLocaleDateString("en-US", {
        month: "long"
    });

    var year = date.getFullYear();

    var fullDate = day + ", " + dayNumber + " " + month + " " + year;

    // Display time and date
    document.getElementById("MyClockDisplay").innerHTML = time;
    document.getElementById("MyDateDisplay").innerHTML = fullDate;

    setTimeout(ShowTime, 1000);
}

ShowTime();
