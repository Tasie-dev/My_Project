
      // === SIMPLE VARIABLES ===
      let isDarkTheme = false;
      let currentQuoteIndex = 0;
      let pagesRead = 0;
      let progressPercent = 0;

      // Simple array of quotes
      let quotes = [
        {
          text: "A reader lives a thousand lives before he dies...",
          author: "George R.R. Martin",
        },
        {
          text: "Books are a uniquely portable magic.",
          author: "Stephen King",
        },
        {
          text: "Reading is to the mind what exercise is to the body.",
          author: "Joseph Addison",
        },
        {
          text: "The more that you read, the more things you will know.",
          author: "Dr. Seuss",
        },
      ];

      // === SIMPLE FUNCTIONS ===

      // Function to change theme
      function changeTheme() {
        let body = document.body;
        let button = document.querySelector(".theme-toggle");

        if (isDarkTheme) {
          // Switch to light
          body.className = "light";
          button.textContent = "Switch to Dark Theme";
          isDarkTheme = false;
        } else {
          // Switch to dark
          body.className = "dark";
          button.textContent = "Switch to Light Theme";
          isDarkTheme = true;
        }

        showMessage("Theme changed!");
      }

      // Function to show a simple message
      function showMessage(text) {
        let messageBox = document.getElementById("messageBox");
        messageBox.textContent = text;
        messageBox.style.display = "block";

        // Hide message after 2 seconds
        setTimeout(function () {
          messageBox.style.display = "none";
        }, 2000);
      }

      // Function to add bounce animation
      function addBounce(elementId) {
        let element = document.getElementById(elementId);
        element.classList.add("bounce");

        // Remove animation class after animation ends
        setTimeout(function () {
          element.classList.remove("bounce");
        }, 500);
      }

      // === STATS FUNCTIONS ===

      // Add a book
      function addBook() {
        let booksElement = document.getElementById("booksCount");
        let currentBooks = parseInt(booksElement.textContent);
        let newCount = currentBooks + 1;

        booksElement.textContent = newCount;
        addBounce("booksCount");
        showMessage("Book added! Total: " + newCount);
      }

      // Add reading hours
      function addHours() {
        let hoursElement = document.getElementById("hoursCount");
        let currentHours = parseInt(hoursElement.textContent);
        let newCount = currentHours + 5;

        hoursElement.textContent = newCount;
        addBounce("hoursCount");
        showMessage("Added 5 hours! Total: " + newCount);
      }

      // Add to streak
      function addDay() {
        let streakElement = document.getElementById("streakCount");
        let currentStreak = parseInt(streakElement.textContent);
        let newCount = currentStreak + 1;

        streakElement.textContent = newCount;
        addBounce("streakCount");
        showMessage("Streak increased! " + newCount + " days");
      }

      // === QUOTE FUNCTIONS ===

      // Change to next quote
      function changeQuote() {
        // Move to next quote
        currentQuoteIndex = currentQuoteIndex + 1;

        // If we reach the end, go back to first quote
        if (currentQuoteIndex >= quotes.length) {
          currentQuoteIndex = 0;
        }

        // Get the new quote
        let newQuote = quotes[currentQuoteIndex];

        // Update the text on page
        document.getElementById("currentQuote").textContent =
          '"' + newQuote.text + '"';
        document.getElementById("currentAuthor").textContent =
          "- " + newQuote.author;

        showMessage("New quote loaded!");
      }

      // === COUNTER FUNCTIONS ===

      // Add one page
      function addOne() {
        pagesRead = pagesRead + 1;
        document.getElementById("counter").textContent = pagesRead;
        addBounce("counter");

        if (pagesRead === 10) {
          showMessage("Great! You read 10 pages!");
        } else if (pagesRead === 50) {
          showMessage("Awesome! 50 pages completed!");
        } else if (pagesRead === 100) {
          showMessage("Amazing! 100 pages read!");
        }
      }

      // Add ten pages
      function addTen() {
        pagesRead = pagesRead + 10;
        document.getElementById("counter").textContent = pagesRead;
        addBounce("counter");
        showMessage("Added 10 pages! Total: " + pagesRead);
      }

      // Reset counter
      function resetCounter() {
        pagesRead = 0;
        document.getElementById("counter").textContent = pagesRead;

        let counterElement = document.getElementById("counter");
        counterElement.classList.add("shake");

        setTimeout(function () {
          counterElement.classList.remove("shake");
        }, 500);

        showMessage("Counter reset to 0");
      }

      // === PROGRESS FUNCTIONS ===

      // Update progress bar
      function updateProgress() {
        progressPercent = progressPercent + 10;

        // Don't go over 100%
        if (progressPercent > 100) {
          progressPercent = 100;
        }

        // Update the progress bar
        let progressBar = document.getElementById("progressBar");
        let progressText = document.getElementById("progressText");

        progressBar.style.width = progressPercent + "%";
        progressText.textContent = progressPercent + "% Complete";

        if (progressPercent === 100) {
          showMessage("Goal completed! Well done! 🎉");
        } else {
          showMessage("Progress updated: " + progressPercent + "%");
        }
      }

      // === BOOK FUNCTIONS ===

      // Show book information
      function showBookInfo(bookTitle) {
        showMessage("You clicked: " + bookTitle);

        // Add some fun facts about each book
        if (bookTitle === "The Joy of Reading") {
          setTimeout(function () {
            showMessage("This book teaches you why reading is amazing!");
          }, 2500);
        } else if (bookTitle === "Adventure Stories") {
          setTimeout(function () {
            showMessage("Full of exciting adventures and heroes!");
          }, 2500);
        } else if (bookTitle === "Fantasy Worlds") {
          setTimeout(function () {
            showMessage("Enter magical worlds with dragons and wizards!");
          }, 2500);
        } else if (bookTitle === "Knowledge & Growth") {
          setTimeout(function () {
            showMessage("Learn new things and grow your mind!");
          }, 2500);
        }
      }

      // === WHEN PAGE LOADS ===

      // This runs when the page first loads
      window.onload = function () {
        showMessage("Welcome to your reading page!");

        // Start with some progress
        setTimeout(function () {
          progressPercent = 30;
          document.getElementById("progressBar").style.width = "30%";
          document.getElementById("progressText").textContent = "30% Complete";
        }, 1000);
      };
    