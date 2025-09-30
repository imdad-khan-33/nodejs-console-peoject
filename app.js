const fs = require('fs');

const readline = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout,
});


const loadData = () => {
    if (fs.existsSync('mood.txt')) {
        const data = fs.readFileSync('mood.txt', 'utf8');
        return JSON.parse(data);
    }
    return [];
};


const saveData = () => {
    fs.writeFileSync('mood.txt', JSON.stringify(moods, null, 2), 'utf8');
};

const moods = loadData();

// Show menu
const showMenu = () => {
    console.log("\n Mental Health Tracker");
    console.log("1: Add today mood");
    console.log("2: View all moods");
    console.log("3: Delete mood entry");
    console.log("4: Exit");
    console.log("5: Filter moods by type"); 

    readline.question("Choose option (1-5): ", handle);
};


const handle = (option) => {
        if (option === '1') {
        const today = new Date().toLocaleDateString();

        console.log("\nHow do you feel today?");
        console.log("1 - Very Bad");
        console.log("2 - Bad");
        console.log("3 - Okay");
        console.log("4 - Good");
        console.log("5 - Very Good");

        readline.question("Enter the number (1 - 5): ", (moodnum) => {
            
            if (moodnum >= '1' && moodnum <= '5') {

                const moodname = {
                    '1': 'Very Bad',
                    '2': 'Bad',
                    '3': 'Okay',
                    '4': 'Good',
                    '5': 'Very Good',
                };

                const entry = {
                    date: today,
                    mood: moodname[moodnum],
                };

                moods.push(entry);
                saveData();

                console.log(" Data saved:", entry);
                showMenu();
            } else {
                console.log(" Invalid mood number");
                showMenu();
            }
        });

    } else if (option === '2') {
        if (moods.length === 0) {
            console.log("No moods found ");
        } else {
            console.log("\n All Saved Mood");
            moods.forEach((mod,i) => {
                console.log(`${i + 1}. ${mod.date} - ${mod.mood}`);
            });
        }
        showMenu();

    } else if (option === '3') {
        if (moods.length === 0) {
            console.log("No moods to delete");
            showMenu();
        } else {
            console.log("\nDelete Mood Entry ");
            moods.forEach((mod,i) => {
                console.log(`${i + 1}. ${mod.date} - ${mod.mood}`);
            });

            readline.question("Enter the number of mood to delete: ", (num) => {
               const index = parseInt(num) - 1; 
                if (index >= 0 && index < moods.length) {
                    console.log(" Deleted:", moods[index]);
                    moods.splice(index, 1);
                    saveData();
                } else {
                    console.log(" Invalid mood number");
                }
                showMenu();
            });
        }

    } else if (option === '4') {
        console.log(" Take care!");
        readline.close();



        /////filter.....=


    } else if (option === '5') {
        if (moods.length === 0) {
            console.log("No moods to filter");
            showMenu();
        } else {
            readline.question("Enter mood to filter Very ,Bad, Okay, Good, Very Good: ", (searchMood) => {               
                 const filtered = moods.filter(m => m.mood.toLowerCase() === searchMood.toLowerCase());

                if (filtered.length === 0) {
                    console.log(" No entries found for:", searchMood);
                } else {
                    console.log(`\n Filtered Moods (${searchMood}):`);
                          filtered.forEach((mod,i) => {
                        console.log(`${i + 1}. ${mod.date} - ${mod.mood}`);
                    });
                }
                showMenu();
            });
        }

    } else {
        console.log(" Invalid option.");
        showMenu();
    }
};

console.log(" Welcome to the Health Tracker");
showMenu();

