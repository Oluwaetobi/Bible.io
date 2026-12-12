corrupted_link_send_user_back_through_index_html_page();
function corrupted_link_send_user_back_through_index_html_page() {
    // This is supposed to be the FIRST function that runs in the entire JavaScript file program, because it is 
    // very important and crucial, read notes for more information

    // warning notes (DON'T get hacked through Self-XXS) and recruit developer note (Bible.io Team recruitment)
    const warning_note = sessionStorage.getItem('warning_important')
    console.log(warning_note);
    /** NOTE: This function should be implemented in every JavaScript file EXCEPT for the outer index.js,
     * note there are 2 index.js files, one inside the Front-End-Development folder and one outside of it,
     * which is known as the "outer index.js"
     */

    /** Alright, so essentially, there's some important data that needs to be uploaded onto the user's
     * computer for some essentials parts of the website, I can detect whether that stuff has been uploaded
     * like so, using my simple protocol, if one has been uploaded, then all has been uploaded and vice versa
     * 
     * if the data has not been uploaded, then it will send the user back through the outer index.html file,
     * remember, this is different from the index.html file that exists inside the folder called Front-End-Development.
     * The user will be sent back to go collect that data before they can proceed again normally with the website.
     * 
     * One of the way that this link is technically "corrupted" is if it sends the user to a page other than the outer
     * index.html file first, such as the hall of fame or account page, anything that is NOT the outer index.html file
     */
    if (warning_note) {
        // warning_important has been uploaded, that means the rest of the data has been uploaded too
    } else {
        // warning_important has NOT been uploaded, that means NONE of the data has been uploaded
        window.location.href = "/index.html"; 
        /**IMPORTANT NOTE, there's a different between /index.html and index.html, /index.html is the root folder
         * which is the root directory of the current domain, this is called the "absolute path"
         * while index.html instructs the browser to start looking for the index.html file relative to the 
         * current folder path your are in. And remember I don't want that, I want it to go to the index.html file
         * outside of all the folders, the absolute path, to the root directory of the current domain.
         * 
         * Extra note: if you are running this program directly from your Hard Drive, NOT Local Host!! But your hard
         * drive such as (file://) or C:/ or you run this program without debugging from VSCode, if this function
         * tries to redirect you to the root index.html file, it will crash, because the web address will end
         * up being just /index.html and since there is no domain on the hard drive, it will end up crashing
         */
    }
}
/**First of all if you think I write comments for fun, you are making a huge mistake, these comments are not
 * just for me but I write comments so that if anyone looks at the code in this game, they can understand
 * things that won't come to mind initially, PLEASE READ THE COMMENTS, they explain some of the methods
 * I'm using, and why I am doing what I am doing, no matter how good you are at coding, you willl always
 * forget why you did something a particular way, every good coder, writes good comments, a wise man once said
 * the faintest pen is better than the sharpest memory, and why is that, because even if you write something
 * faintly as long as you know how to read, it is engraved forever and can always be read, but no matter
 * how good your memory is, you always forget it at some point so START WRITING COMMENTS WHEN YOU CODE!!
 */

/**First of all lets take care of the loading page */
window.addEventListener("load", () => {
    /**And YES this actually detect when the page has finished loading */
    // first of all get access to the loader class
    const loader = document.querySelector(".loader");

    if (!loader) {return;} // Prevents errors if the loader doesn't exist

    loader.classList.add("loader-hidden");

    /* we don't want to just remove it from the screen but also remove it from our code too,
    we might not be able to currently see it, but it is in fact still there hiding in the back, 
    so let's deal with that like so */
    loader.addEventListener("transitionend", () => {
        // once the transition has ended we will do
        loader.remove();
        // we removed the loader class, yay!
    })
});


const username_input = document.getElementById('username-input');
const error_message = document.getElementById('error-message');
const form = document.getElementById('form');

form.addEventListener('submit', (e) => {
    /** Prevents form from submitting by default, because the latter part for the function for 
     * getCreateNameFormErrors, when checking for innappropriate names, there's a for loop which takes
     * too long, so the original method didn't work and now i have to create work arounds
     */
    e.preventDefault();
    
    let errors = [];
    errors = getCreateNameFormErrors(username_input.value)
    console.log("errors length: " + errors.length)
    
    if (errors.length > 0) {
        // If there are any errors, prevent the form from being submitted
        error_message.innerText = errors.join(". ");
    } else {
        saveName();
        form.reset();
        window.location.reload();
        
    }
    
})

var innappropriate_names = ["sex", "fuck", "bitch", "islam", "muslim", "LGBTQ", "Motherfucker", "satan", "Asshole", "Arsehole", "penis", "dick", "shit", "prick", "crap", "intercourse", "kill", "breasts", "allah", "piss", "cunt", "cocksucker", "tits", "motherfucker", "Bastard", "crap", "heck", "bastard", "die", "death"];

function getCreateNameFormErrors (username) {
    let errors = []
    if(username === '' || username == null) {
        errors.push('Username is required!');
        username_input.parentElement.classList.add('incorrect');
    }
    if(username.length < 2) {
        errors.push('Your name is too short!');
        username_input.parentElement.classList.add('incorrect');
    }
    if(username.length > 18) {
        errors.push('Your name is too long!');
        username_input.parentElement.classList.add('incorrect');
    }
    // check if the name is appropriate, rejects bad names
    for (let i = 0; i < innappropriate_names.length; i++) {
        var split_name = username.split("");
        var split_name_check = innappropriate_names[i].split("");
        var bad_name = true;

        var length_of_shortest = split_name_check.length;
        if (split_name.length < split_name_check.length) {
            length_of_shortest = split_name.length
        }
        /* the length of the person's name cannot be less than the length of the innappropriate name, or
        else it must skip it, that way we aren't rejecting names that are things like ad, which if 
        you add more words than it becomes a bad name */
        if (split_name.length < split_name_check.length) {
            bad_name = false;
        } else {
            // check if the word is contained anywhere in their name | EXTRA LAYER OF PROTECTION
            for (let k = 0; k <= (split_name.length - split_name_check.length); k++) {
                // goes through the entire word at an incremented index to see if it is contained in the word
                for (let j = 0; j < split_name_check.length; j++) {
                    // goes through the entire word
                    if (split_name[j + k].toLowerCase() != split_name_check[j].toLowerCase()) {
                        // converts everything to lowercase too, this makes comparison not case sensitive which is more accurate
                        // not the same as the innappropriate name, the name is appropriate
                        bad_name = false;
                    } 
                }
                // at the end of each check, check if it is a bad name
                is_it_bad_or_not();
            }
        }
        
        function is_it_bad_or_not () {
            if (bad_name == true) {
                // if the name is bad for any of the word iterations then reject it
                errors.push("That name is NOT appropriate, please change it!!!")
                username_input.parentElement.classList.add('incorrect');
                console.log("Bad word match: " + innappropriate_names[i]);
                console.log(i);
            }
            // reset bad_name to true so I can have a clean slate for the next iteration
            bad_name = true;
        }
    }
    return errors;
}

/** removes classList which is called incorrect, this helps with it displaying 
 * the label as red when there's an error */
// only filters it out if there's more than one thing to filter
const allInputs = [username_input].filter(input => input!= null);

allInputs.forEach (input => {
    input.addEventListener('input', () => {
        if(input.parentElement.classList.contains('incorrect')) {
            input.parentElement.classList.remove('incorrect')
            error_message.innerText = ''
        }
    })
})

var i_am_a_boy = true;
var i_am_a_girl = false;

const canvas = document.getElementById('myCanvas');
const ctx = canvas.getContext('2d');
var i_am_a_developer = false;
const top_border = 90;
const side_border = 2;
let mouseX = 0;
let mouseY = 0;

var my_name = "Unknown Player"

/* I'm doing let instead of const because I need to be able to reassign this object, originally
made in play.js and now everytime I update it, I must update it in learn.js and account.js, I tried
to prevent that from happening, but alas, I can't, or else, the program will crash in unexpected
cases, remember to update reset_all_data_in_backup_history function() and the 
use_score_backups_from_history_if_needed() function in learn.js and account.js, 
those are most vital, probably the only function that will need updating when functions
 related to my_history are updated in play.js */
let my_history = {
    games_history: [],
    todays_date: 0,
    todays_month: 0,
    todays_year: 0,
    // backups for points and highscores in case the site doesn't support cookies or blocks cookies
    my_points: 0,
    my_highscores: [0, 0, 0, 0],
};

var box_x_pos = 1;
var gameOn = false;
/* Being able to copy and paste text by using HTML is super important, especially when the text is super long,
that's one thing I like about HTML. As well as it's the core foundation to building websites. */
var play_front_page_text = [];

var my_country = "America";
var my_points = 0;
var my_highscores = [0, 0, 0, 0];
var my_cash = 0;
var my_bibletar_svg = [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1];

// games played in player's lifetime, also known as "races"
var games_played = 0;
var win_rate;

var recent_games_won = 0;
var recent_games_played = 0;
var store_recent_games_played = [0];
var store_recent_games_won = [0];


var img_background = new Image();
img_background.src = "./images/background1.svg"; // Set source URL
img_background.alt = "background image";

var img_my_country = new Image();
img_my_country.src = "./images/country_America.svg"; // Set source URL
img_my_country.alt = "my country";

var img_face = new Image();
img_face.src = "./images/face_men1.svg"; // Set source URL
img_face.alt = "face image";

var img_shirt = new Image();
img_shirt.src = "./images/shirt_men1.svg"; // Set source URL
img_shirt.alt = "shirt image";

var img_glasses = new Image();
img_glasses.src = "./images/glasses_men1.svg"; // Set source URL
img_glasses.alt = "glasses image";

var img_hats = new Image();
img_hats.src = "./images/hats_men1.svg"; // Set source URL
img_hats.alt = "hats image";

var img_eyes = new Image();
img_eyes.src = "./images/eyes1.svg"; // Set source URL
img_eyes.alt = "eyes image";

var img_eyebrows = new Image();
img_eyebrows.src = "./images/eyebrows_men1.svg"; // Set source URL
img_eyebrows.alt = "eyebrows image";

var img_noses = new Image();
img_noses.src = "./images/noses1.svg"; // Set source URL
img_noses.alt = "noses image";

var img_mouths = new Image();
img_mouths.src = "./images/mouths_men1.svg"; // Set source URL
img_mouths.alt = "mouths image";

var img_hair = new Image();
img_hair.src = "./images/hair_men1.svg"; // Set source URL
img_hair.alt = "hair image";

window.addEventListener('mousemove', (event) => {
    mouseX = event.clientX;
    mouseY = event.clientY;
    /* account for the automatic zoom in and zoom out function called
     scale_web_size_based_on_users_pc_or_mobile_width */
    mouseX /= scale;
    mouseY /= scale;
    // This is to counter for where the canvas is actually created on the screen
    mouseX -= side_border;
    mouseY -= top_border;
})

/* On most mobile devices, window.screen.width reports the physical/default screen width
rather than the rotated width, this means sometimes window.screen.width doesn't change
when the user rotates their mobile device into portrait or landscape mode, and it always
reports the width of the phone in landscape mode regardless of whether the phone
is in landscape mode or portrait mode. So instead of betting on the fact that most of the time
 it will report it in landscape mode, I check to see when it does and when it doesn't that 
way our automatic scaling and zoom is always accurate. Regardless of the way mobile
developers decide to program their devices 
After TESTING this, I've realized that the steps and protocls I've taken are nearly perfect
however whoever designed mobile devices designed them poorly, which is why my code
fails to work sometimes when it should, well I tried, hey at least landscape mode works fine,
glory be to God!
*/
var landscape_mode;
var previous_screen_width = window.screen.width;
var previous_screen_height = window.screen.height;
var device_automatically_updates_width_and_height;
var device_rotated_times = 0;
if (window.screen.width > window.screen.height) {
    landscape_mode = true;
} else {
    landscape_mode = false;
}
const portraitQuery = window.matchMedia("(orientation: portrait)");
function handle_device_rotation_change_mode (event) {
    // checks whether the device is in landscape mode or portrait mode
    if (event.matches) {
        console.log("You switched your mobile/device into Portrait Mode");
        landscape_mode = false;
    } else {
        console.log("You switched your mobile/device into to Landscape Mode");
        landscape_mode = true;
    }
    // the user changed his or her device into portrait or landscape mode
    /* asynchronously calls function after 0.5 seconds, remember that the delay frequently falls between 
    150ms and 300ms, and can occasionally spike to 500ms if the main thread is busy rendering a 
    complex layout 
    
    Notes:
    orientationchange event often fires the moment the device hardware registers a rotation, before the 
    browser's layout engine has finished recalculating the new viewport dimensions. Because the event 
    fires early, querying window.innerWidth or window.screen.width inside that listener frequently returns
     the old (pre-rotation) dimensions on Android and other mobile devices.*/
    const automatic_zoom_timerId = setTimeout(account_for_delay_in_bad_firing_and_low_rotation_data_info_update_latency, 500);
    /* cancels the scheduled call if I want to
    clearTimeout(automatic_zoom_timerId);
    */
}
function check_if_phone_automatically_updates_screen_width () {
    // checks whether the mobile device updates window.screen.width when the user rotates their device
    if (window.screen.width == previous_screen_width) {
        device_automatically_updates_width_and_height = false;
        console.log("Your mobile device does NOT update window.screen.width when the user rotates their mobile device");
    } else {
        device_automatically_updates_width_and_height = true;
        console.log("Your mobile device updates window.screen.width when the user rotates their mobile device");
    }
}
function account_for_delay_in_bad_firing_and_low_rotation_data_info_update_latency () {
    /* Whoever designed mobile devices tried, but did not do a very good job, it sometimes takes
    time for the info to update, so I am waiting 0.2 seconds before I do my calculations  */
    check_if_phone_automatically_updates_screen_width();
    reset_zoom_data_because_user_switched_mobile_or_device_into_portrait_or_landscape_mode();
    previous_screen_width = window.screen.width;
    previous_screen_height = window.screen.height;
    device_rotated_times += 1;
}
// does it upon the initial loading of the screen
window.addEventListener('load', ()=> handle_device_rotation_change_mode(portraitQuery));
// does it when the user changes the mobile to landscape or portrait
portraitQuery.addEventListener("change", handle_device_rotation_change_mode);


function wipeOutEntireScreen() {
    ctx.clearRect(0,0, canvas.width, canvas.height);
    if (gameOn != false) {
        // When I keep erasing and rewriting it, I can't copy and paste the text
        big_text.innerText = '';
    }
}

function format_countries_according_to_bibleio_protocols (name_of_variable) {
    if (name_of_variable == "South Africa") {
        name_of_variable = "South_Africa";
    }
    if (name_of_variable == "United Arab Emirates") {
        name_of_variable = "United_Arab_Emirates";
    }
    if (name_of_variable == "South Korea") {
        name_of_variable = "South_Korea";
    }
    if (name_of_variable == "United Kingdom") {
        name_of_variable = "United_Kingdom";
    }
    if (name_of_variable == "New Zealand") {
        name_of_variable = "New_Zealand";
    }
    // return the variable at the end   
    return name_of_variable;
}

decorrupt_country_name();
function decorrupt_country_name() {
    /* on December 10, 2026, Bible.io released a patch because some of the old country names had
    extra spaces, or were sometimes not saved properly according to the Bible.io protocols, and
    even in the future, we might make slight mistakes, this is our best attempt to fix it without
    the user having to resave their country */
    var potential_corrupted_country_name = localStorage.getItem('my_country');
    if (potential_corrupted_country_name == undefined) {
        // it doesn't exist, then return
        return;
    }
    // you can only trim it if it exists, otherwise JavaScript will throw an error
    potential_corrupted_country_name = potential_corrupted_country_name.trim();
    potential_corrupted_country_name = format_countries_according_to_bibleio_protocols(potential_corrupted_country_name);
    localStorage.setItem('my_country', potential_corrupted_country_name);

}


function saveCountry() {
    var countryInputValue = document.getElementById('country-input').value.trim();
    /**Since country is a string I don't need to edit it, unless the name
     * of the country has two words such as South Korea, I will have to set it
     * from "South Korea" to "South_Korea" that way I can access the correct file name for the image
     */
    countryInputValue = format_countries_according_to_bibleio_protocols(countryInputValue);
    console.log(countryInputValue);
    localStorage.setItem('my_country', countryInputValue);
}

function saveName() {
    // get the input value
    const nameInputValue = document.getElementById('username-input').value;

    // save the input value to local Storage
    // the first item is the name of the variable for the local Storage
    localStorage.setItem('my_name', nameInputValue);



    /**Extra information on local Storage
     * How to clear the local storage for the particular website: localStorage.clear();
     * 
     * localStorage is a property that allows JavaScript sites and apps to save key-value pairs in a
     *  web browser with no expiration date. This means the data stored persists even after the
     *  user closes the browser or restarts the computer.
     * 
     * To retrieve data, pass the key name. If the key doesn't exist, it returns null.
     * 
     * To remove a specific key-value pair, pass the exact key name. 
     * javascript
     * localStorage.removeItem('theme');


    localStorage can only store data as strings. If you attempt to save a number, boolean, array, or
     object directly, JavaScript will automatically force it into a string format. For an object, this results
      in the broken string "[object Object]". [1] (https://www.youtube.com/watch?v=AUOzvFzdIk4), 
      [2] (https://www.youtube.com/watch?v=-ZRDZyUjEEI&t=12),
       [3] (https://blog.logrocket.com/localstorage-javascript-complete-guide/)To store complex data like 
       arrays or objects, you must convert them into a JSON string when saving, and parse them back 
       into JavaScript when reading: [1] (https://rxdb.info/articles/localstorage.html), 
       [2] (https://www.youtube.com/watch?v=-ZRDZyUjEEI&t=12)


       const user = { name: 'Alice', score: 42 };

// ❌ WRONG: localStorage.setItem('userData', user); -> stores "[object Object]"

//  RIGHT: Convert to a string first
localStorage.setItem('userData', JSON.stringify(user));

//  RIGHT: Read and convert back to an object
const savedUser = JSON.parse(localStorage.getItem('userData'));
console.log(savedUser.name); // Outputs: "Alice"


     */
}

function save_Data_to_Local_or_Session_Storage () {
    /* Don't join this function to the saveName function, because saveName only needs to be called
    when the user changes their name and presses the submit button, if it is saved at any other
    point in time, it will be saving a blank name */
    if (corrupted_data == true) {
        /* if the data has been corrupted, I can't save it again, or else me deleting the item from local
        storage becomes futile, the deeper and explained reason why I can't save it again is because
        I've just loaded the data into the object already meaning that even though I removed the
        item from local storage I would be resaving the corrupted data in my object back into
        localstorage again making the intial deletion futile and worthless!! */
        return;
    }
    localStorage.setItem('my_history', JSON.stringify(my_history));

}

localStorageAndSessionStorageData();
function localStorageAndSessionStorageData () {

    /* If you don't know what these 4 lines of code, here's a reference
    https://youtu.be/8tL5P-RtAH0?si=Ezf5reG8uux_d8bY
     */
    var cookies = document.cookie
    .split(';')
    .map(cookie => cookie.split('='))
    .reduce((accumulator, [key, value]) => ({ ...accumulator, [key.trim()]: decodeURIComponent(value) }), {});

    /** I use this function to read out my local and Session Storage Data */
    const savedName = localStorage.getItem('my_name');
    
    /* if the cookies exist, then parse them, if not then don't
    if I parse cookies that don't exist it will crash the program because this is a syntax error 
    
    note: instead of having constants I have variables, because I need to be able to reassign them in this case since 
    they are cookies and the need to be parsed that is if they even exist */
    var savedHighscores = cookies.my_highscores;
    var savedPoints = cookies.my_points;
    if (savedHighscores) {
        savedHighscores = JSON.parse(savedHighscores);
    }
    if (savedPoints) {
        savedPoints = JSON.parse(savedPoints);
    }
    
    const saved_bibletar_svg = JSON.parse(localStorage.getItem('my_bibletar_svg'));
    const saved_cash = JSON.parse(localStorage.getItem('my_cash'));
    const saved_country = localStorage.getItem('my_country');
    const saved_games_played = JSON.parse(localStorage.getItem("games_played"));
    const saved_recent_games_played = JSON.parse(localStorage.getItem('store_recent_games_played'));
    const saved_recent_games_won = JSON.parse(localStorage.getItem('store_recent_games_won'));
    const saved_games_history = JSON.parse(localStorage.getItem('my_history'));
    const developer_tools = JSON.parse(localStorage.getItem('i_am_a_developer'));
    
    if (developer_tools) {
        i_am_a_developer = developer_tools;
    }

    if (savedName) {
        my_name = savedName;
    } else {
        // The user has not created a name yet
        my_name = "Guest Player"
    }

    if (savedHighscores) {
        my_highscores = savedHighscores;
    } else {
        // do nothing, because the array has already been created at the top
    }

    if (savedPoints) {
        my_points = savedPoints;
    } else {
        // do nothing, because the variable has already been created and set to zero at the top
    }

    if(saved_bibletar_svg) {
        my_bibletar_svg = saved_bibletar_svg;
    } else {
        // do nothing, has already been created to default
    }

    if (saved_cash) {
        my_cash = saved_cash;
    } else {
        // do nothing, has already been created and set to default
    }

    if (saved_country) {
        my_country = saved_country;
    } else {
        // do nothing, has already been created and set to default
    }

    if (saved_games_played) {
        games_played = saved_games_played;
    } else {
        // do nothing, has already been created and set to default
    }

    if (saved_recent_games_played) {
        store_recent_games_played = saved_recent_games_played;
    } else {
        // do nothing, has already been created and set to default
    }

    if (saved_recent_games_won) {
        store_recent_games_won = saved_recent_games_won;
    } else {
        // do nothing, has already been created and set to default
    }


    /* this stuff should happen at the end, nothing should go below this inside this function 
    WARNING!!!! putting anything under this could reset people's data that they've worked
    months to get, CAUTION MUST BE EXERCISED, DON'T PUT ANY NEW FUNCTION OR DECLARATIONS BELOW THIS,
    it is DEPENDENT on other data already being received from localstorageandsessionstoragedata
    function, RUN LAST!! */
    if (saved_games_history) {
        my_history = saved_games_history;
        if (my_history.todays_date == undefined || my_history.todays_month == undefined || my_history.todays_year == undefined) {
            // these variables don't exist
            delete_my_history();
        }
        check_if_data_in_backup_history_needs_to_be_reset();
        use_score_backups_from_history_if_needed();
    } else {
        // do nothing, has already been created and set to default
    }
}
function check_if_data_in_backup_history_needs_to_be_reset() {
    /* Always run this function before saving scores or points, and preferably before updating
     data in backup history or awarding points or rewards */
    /* Data gets reset every day */
    const date = new Date();
    const date_num = date.getDate();
    const month_num = date.getMonth();
    const year_num = date.getFullYear();

// if any of them are different than, it's a different day, and the data needs to be reset
    if (my_history.todays_date !== date_num || my_history.todays_month !== month_num || my_history.todays_year !== year_num) {
        // reset games history
        reset_all_data_in_backup_history();
    } else {
        // do nothing, I don't need to reset my games history
    }

     /* HAPPENS AFTER: checking whether dates needs to be reset, because someone might be
     playing in the middle of the night, so we always need to check, and after all that
     we set todays date to the current data in our history */
    if (my_history.todays_date !== undefined) {
        my_history.todays_date = date_num;
    }
    if (my_history.todays_month !== undefined) {
        my_history.todays_month = month_num;
    }
    if (my_history.todays_year !== undefined) {
        my_history.todays_year = year_num;
    }
}
function reset_all_data_in_backup_history() {
    my_history.games_history = [];
    if (my_history.my_points !== undefined) {
        my_history.my_points = 0;
    }
    if (my_history.my_highscores !== undefined) {
        for (let i = 0; i < my_highscores.length; i++) {
            my_history.my_highscores[i] = 0;
        }
    }
}

var corrupted_data = false;
function delete_my_history() {
    /* need to delete backup because it has become corrupted there are variables missing from the object,
    the reason why there might be variables missing from the object is because I added new variables that
    I also want to back up and track in my_history, or it could be because the user got hacked or
    someother unpredictable computer issue and etc. I also have to apply this in the function
    save_Data_to_Local_or_Session_Storage, or else it won't work, because remember, that the 
    corrupted data has already been loaded into the object and the only way to stop that
    from the start of the program is by refusing to save anything anymore, so the next time the
    program is loaded, no corrupt data is loaded into the object */
    localStorage.removeItem('my_history');
    corrupted_data = true;
}
function use_score_backups_from_history_if_needed () {
    /* It is possible that these values might not exist, always check if they exist before
    setting a different variable to it's value */
    if (my_points == 0) {
        /** If my_points equals 0 then we need to use our BACKUPS, remember that this is
         * the MOST EFFECTIVE WAY to know whether back ups are need, if your points equals 0
         */
        // cookies failed because site is blocking cookies, use data from back ups
        if (my_history.my_points !== undefined) {
            // if it exists
            my_points = my_history.my_points;
        } else {
            delete_my_history();
        }
        if (my_history.my_highscores !== undefined) {
            // if it exists
            for (let i = 0; i < my_highscores.length; i++) {
                my_highscores[i] = my_history.my_highscores[i];
            }
        } else {
            delete_my_history();
        }
    } else {
        // cookies worked
    }

    /* save data, this happens after all the user's data has been loaded, and since cookies aren't
     working because they might be blocked by the website I need to save my_points and other 
     data needed in account after getting it from my backups stored in my_history */
     save_Data_to_Local_or_Session_Storage();

     /* An important thing I learned is that if I do if (my_history.my_points) does not actually
     mean the variable does not exist, but if the variable equals 0 it does not run, so the best
     way to check if the variable does not exist is by doing if (my_history.my_points !== undefined */
}

figure_out_whether_i_am_a_boy_or_a_girl();
function figure_out_whether_i_am_a_boy_or_a_girl () {
    if (my_bibletar_svg[0]  == 1) {
        i_am_a_boy = true;
        i_am_a_girl = false;
    } else {
        i_am_a_girl = true;
        i_am_a_boy = false;
    }
}

function loadingBox() {
    // looading box
    ctx.fillStyle = 'rgba(255, 26, 104, 1)';
    ctx.fillRect(50 + box_x_pos, canvas.height - 100, 50, 50);
    
    box_x_pos += 3;
    if (box_x_pos > canvas.width + 50) {
        box_x_pos = -100;
    }

}

function myBibletar () {

    // WRITE Player Clicked's NAME
    var name_y_pos = 440;

    // black shadow add
    ctx.shadowColor = 'rgb(8, 8, 8)';
    ctx.shadowBlur = 3;
    ctx.shadowOffsetX = 1;
    ctx.shadowOffsetY = 1;

    
    ctx.font = "40px Arial";
    var bolden_text = 2;
    for (let i = 0; i < bolden_text; i++) {
        ctx.fillStyle = 'rgb(0, 0, 0)';
        ctx.strokeText(my_name, 50, name_y_pos);
    }
    ctx.strokeStyle = 'rgb(255, 255, 255)';
    ctx.strokeText(my_name, 50, name_y_pos);
    ctx.fillStyle = 'rgb(255, 255, 255)';
    ctx.fillText(my_name, 50, name_y_pos);
    
    // black shadow remove
    ctx.shadowColor = "white";
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;


    /** Have to recalculate the src link based off of my_bibletar_svg */
    img_background.src = "./images/background" + my_bibletar_svg[1] + ".svg";
    img_eyes.src = "./images/eyes" + my_bibletar_svg[6] + ".svg";
    img_noses.src = "./images/noses" + my_bibletar_svg[8] + ".svg";
    if (i_am_a_boy == true) {
        /**You might be wondering why include face as well, because women's necks are in
         * fact visibily thinner, and men's necks are in fact visibly thicker, also
         * women sometimes put on makeup, which means their mouths = lips will be
         * different colors, also there are also some other differences which i will leave
         * up to the professionals
         */
        img_face.src = "./images/face_men" + my_bibletar_svg[2] + ".svg";
        img_shirt.src = "./images/shirt_men" + my_bibletar_svg[3] + ".svg";
        img_glasses.src = "./images/glasses_men" + my_bibletar_svg[4] + ".svg";
        img_hats.src = "./images/hats_men" + my_bibletar_svg[5] + ".svg";
        img_eyebrows.src = "./images/eyebrows_men" + my_bibletar_svg[7] + ".svg";
        img_mouths.src = "./images/mouths_men" + my_bibletar_svg[9] + ".svg";
        img_hair.src = "./images/hair_men" + my_bibletar_svg[10] + ".svg";
    } else {
        if (i_am_a_girl == true) {
            img_face.src = "./images/face_women" + my_bibletar_svg[2] + ".svg";
            img_shirt.src = "./images/shirt_women" + my_bibletar_svg[3] + ".svg";
            img_glasses.src = "./images/glasses_women" + my_bibletar_svg[4] + ".svg";
            img_hats.src = "./images/hats_women" + my_bibletar_svg[5] + ".svg";
            img_eyebrows.src = "./images/eyebrows_women" + my_bibletar_svg[7] + ".svg";
            img_mouths.src = "./images/mouths_women" + my_bibletar_svg[9] + ".svg";
            img_hair.src = "./images/hair_women" + my_bibletar_svg[10] + ".svg";
        }
    }



    function resizeImageByPixels_and_draw (what_to_draw, x_pos_ribp, y_pos_ribp, pixel_size, type_of_drawing) {
        /** be careful there is a different between "=" and "+=" using the other the wrong can be CATASTROPHIC
         * for players, with the current code design, increase_width_by is the only thing that should
         * use "=" and not "-=" or "+=" !!!
         */
        my_pixels_height = pixel_size;
        var increase_width_by = 0;
        /* specific drawing is based to get the number that goes between the type of drawing whether
        background, hats, shirt, and etc and between the ".svg" so for instance hats_men3.svg or
        background25.svg, I am getting the number based between the type of drawing and the ".svg" this
        helps me access the actual drawing, not just based off of visible placement in the closet 
        or in the shop, but the actual number of the svg which never changes  
        */

        /** It is important to note that the way specific_drawing in accounts.js and shop.js is
         * exactly the same, it gets the correct svg number, but the detection method is different
         * in shop.js it calls the function detect_specific_drawing(specific_drawing, type_of_drawing);
         *  and goes through some complex math structure using different variables and searching through
         * an array of arrays, but here, it's all made simple, with the creation of my_bibletar_svg which
         * is based off of a complex math engine I designed in shop.js, I am easily able to detect the
         * svg number and get the specific drawing.
         * 
         */
        var specific_drawing = my_bibletar_svg[type_of_drawing];

        // over here I resize the width based off of the given height
        // background
        if (type_of_drawing == 1) {
            increase_width_by = 1.2;
        }
        //face
        if (type_of_drawing == 2) {
            increase_width_by = 1.1;
        }
        // shirt
        if (type_of_drawing == 3) {
            // default
            increase_width_by = 1.7;

            if (i_am_a_boy == true) {
                if (specific_drawing >= 38 && specific_drawing <= 62 || specific_drawing == 30) {
                     my_pixels_height += 15;
                     x_pos_ribp += -6;
                     y_pos_ribp -= 10;
                     increase_width_by = 1.60;
                }
                if (specific_drawing >= 58 && specific_drawing <= 62) {
                     my_pixels_height -= 10;
                     x_pos_ribp += 2;
                     y_pos_ribp += 6;
                     increase_width_by = 1.7;
                }
                if (specific_drawing >= 69 && specific_drawing <= 74) {
                    my_pixels_height += 15;
                    x_pos_ribp += -11;
                    y_pos_ribp -= 10;
                    increase_width_by = 1.65;
                }
                if (specific_drawing == 82) {
                    my_pixels_height += 5;
                    x_pos_ribp -= 6;
                    y_pos_ribp -= 7;
                    increase_width_by = 1.76;
                }
                if (specific_drawing == 85) {
                    my_pixels_height += 50;
                    x_pos_ribp -= 2;
                    y_pos_ribp -= 52;
                    increase_width_by = 1.16;
                }
            } else {
                if (i_am_a_girl == true ) {
                    if (specific_drawing == 2) {
                        my_pixels_height += 5;
                        x_pos_ribp -= 8.5;
                        y_pos_ribp -= 5;
                        increase_width_by = 1.75;
                    }
                    if (specific_drawing == 27) {
                        my_pixels_height += 5;
                        x_pos_ribp -= 8.5;
                        y_pos_ribp -= 5;
                        increase_width_by = 1.75;
                    }
                    if (specific_drawing == 28) {
                        my_pixels_height += 5;
                        x_pos_ribp += -2;
                        y_pos_ribp -= 4;
                        increase_width_by = 1.7;
                    }
                }
            }
        }
        // glasses
        if (type_of_drawing == 4) {
            // default
            my_pixels_height -= 11.9;
            x_pos_ribp -= 62;
            y_pos_ribp -= 37;
            increase_width_by = 4.0;
            if (i_am_a_boy == true ) {
                if (specific_drawing == 45 || specific_drawing == 46) {
                    my_pixels_height += 34;
                    increase_width_by = 2.1;
                    y_pos_ribp -= 4;
                }
                if (specific_drawing == 60 || specific_drawing == 61) {
                    my_pixels_height += 140;
                    x_pos_ribp -= 18;
                    y_pos_ribp -= 53;
                    increase_width_by = 0.9;
                }
            } else {
                if (i_am_a_girl == true) {
                    if (specific_drawing == 22) {
                        my_pixels_height += 140;
                        x_pos_ribp -= 18;
                        y_pos_ribp -= 53;
                        increase_width_by = 0.9;
                }
                }
            }
        }
        // hats
       if (type_of_drawing == 5) {
            increase_width_by += 2.0;
            if (i_am_a_boy == true) {
                if (specific_drawing >= 1 && specific_drawing <= 8) {
                    // caps
                    my_pixels_height += 11;
                    x_pos_ribp -= 93;
                    y_pos_ribp -= 10;
                    increase_width_by = 3.0;
                }
                if (specific_drawing >= 9 && specific_drawing <= 17) {
                    my_pixels_height += 21;
                    x_pos_ribp -= 96.5;
                    y_pos_ribp -= 40;
                    increase_width_by = 3.0;
                }
                if (specific_drawing >= 18 && specific_drawing <= 22) {
                    my_pixels_height += 21;
                    x_pos_ribp -= 60.5;
                    y_pos_ribp -= 40;
                    increase_width_by = 3.0;
                }
                if (specific_drawing == 23) {
                    my_pixels_height += 121;
                    x_pos_ribp -= 100.5;
                    y_pos_ribp -= 140;
                    increase_width_by = 1.3;
                }
                if (specific_drawing == 24) {
                    my_pixels_height += 60;
                    x_pos_ribp -= 60.5;
                    y_pos_ribp -= 67;
                    increase_width_by = 1.3;
                }
                if (specific_drawing >= 25 && specific_drawing <= 27 || specific_drawing == 31) {
                    my_pixels_height += 60;
                    x_pos_ribp -= 95.5;
                    y_pos_ribp -= 77;
                    increase_width_by = 1.95;
                }
                if (specific_drawing == 28) {
                    my_pixels_height += 90;
                    x_pos_ribp -= 98.5;
                    y_pos_ribp -= 107;
                    increase_width_by = 1.55;
                }
                if (specific_drawing == 29) {
                    my_pixels_height += 60;
                    x_pos_ribp -= 88.5;
                    y_pos_ribp -= 78;
                    increase_width_by = 1.75;
                }
                if (specific_drawing == 30 || specific_drawing >= 32 && specific_drawing <= 39) {
                    my_pixels_height += 20;
                    x_pos_ribp -= 99.5;
                    y_pos_ribp -= 37;
                    increase_width_by = 3.15;
                }
                if (specific_drawing >= 40 && specific_drawing <= 42) {
                    my_pixels_height += 180;
                    x_pos_ribp -= 109.5;
                    y_pos_ribp -= 52;
                    increase_width_by = 1.25;
                }
                if (specific_drawing == 44) {
                    my_pixels_height += 160;
                    x_pos_ribp -= 70.5;
                    y_pos_ribp -= 45;
                    increase_width_by = 0.80;
                }
                if (specific_drawing == 43 || specific_drawing >= 45 && specific_drawing <= 48) {
                    my_pixels_height += 150;
                    x_pos_ribp -= 95.5;
                    y_pos_ribp -= 20;
                    increase_width_by = 1.1;
                }
                if (specific_drawing >= 49 && specific_drawing <= 53) {
                    my_pixels_height += 20;
                    x_pos_ribp -= 67.5;
                    y_pos_ribp -= 25;
                    increase_width_by = 2.3;
                }
                if (specific_drawing >= 54 && specific_drawing <= 57) {
                    my_pixels_height += 65;
                    x_pos_ribp -= 67.5;
                    y_pos_ribp -= 75;
                    increase_width_by = 1.4;
                }
                if (specific_drawing >= 58 && specific_drawing <= 65) {
                    my_pixels_height += 25;
                    x_pos_ribp -= 77.5;
                    y_pos_ribp -= 30;
                    increase_width_by = 2.4;
                }
                if (specific_drawing >= 66 && specific_drawing <= 67) {
                    my_pixels_height += 65;
                    x_pos_ribp -= 84.5;
                    y_pos_ribp -= 72;
                    increase_width_by = 1.7;
                }
                if (specific_drawing >= 68 && specific_drawing <= 71) {
                    my_pixels_height += -20;
                    x_pos_ribp -= 56.5;
                    y_pos_ribp -= -12;
                    increase_width_by = 4.7;
                }
                if (specific_drawing >= 72 && specific_drawing <= 73) {
                    my_pixels_height += 50;
                    x_pos_ribp -= 62.5;
                    y_pos_ribp -= 59;
                    increase_width_by = 1.5;
                }
                if (specific_drawing == 74) {
                    my_pixels_height += 60;
                    x_pos_ribp -= 97.5;
                    y_pos_ribp -= 67;
                    increase_width_by = 1.9;
                }
                if (specific_drawing == 75) {
                    my_pixels_height += 130;
                    x_pos_ribp -= 102.5;
                    y_pos_ribp -= 60;
                    increase_width_by = 1.2;
                }
                if (specific_drawing >= 76 && specific_drawing <= 77) {
                    my_pixels_height += 20;
                    x_pos_ribp -= 108.5;
                    y_pos_ribp -= 30;
                    increase_width_by = 3.5;
                }
                if (specific_drawing == 78) {
                    my_pixels_height += 130;
                    x_pos_ribp -= 69.5;
                    y_pos_ribp -= 22;
                    increase_width_by = 0.9;
                }
                if (specific_drawing == 79) {
                    my_pixels_height += 30;
                    x_pos_ribp -= 43.5;
                    y_pos_ribp -= 53;
                    increase_width_by = 1.4;
                }
                if (specific_drawing >= 80 && specific_drawing <= 82) {
                    my_pixels_height += 40;
                    x_pos_ribp -= 60.5;
                    y_pos_ribp -= 45;
                    increase_width_by = 1.6;
                }
                if (specific_drawing >= 83 && specific_drawing <= 95) {
                        my_pixels_height += 38;
                        x_pos_ribp -= 62.5;
                        y_pos_ribp -= 42;
                        increase_width_by = 1.7;
                }
                if (specific_drawing >= 96 && specific_drawing <= 104) {
                        my_pixels_height += 8;
                        x_pos_ribp -= 62.5;
                        y_pos_ribp -= 12;
                        increase_width_by = 2.5;
                }
                if (specific_drawing >= 105 && specific_drawing <= 109) {
                        my_pixels_height += 98;
                        x_pos_ribp -= 53.0;
                        y_pos_ribp -= 112;
                        increase_width_by = 0.9;
                }
                if (specific_drawing >= 110 && specific_drawing <= 111) {
                        my_pixels_height += 48;
                        x_pos_ribp -= 96.0;
                        y_pos_ribp -= 30;
                        increase_width_by = 2.4;
                }
                if (specific_drawing == 112) {
                        my_pixels_height += 38;
                        x_pos_ribp -= 60.0;
                        y_pos_ribp -= 40;
                        increase_width_by = 1.6;
                }
                if (specific_drawing == 113) {
                        my_pixels_height += 48;
                        x_pos_ribp -= 66.0;
                        y_pos_ribp -= 50;
                        increase_width_by = 1.6;
                }
                if (specific_drawing >= 114 && specific_drawing <= 120) {
                        my_pixels_height += 28;
                        x_pos_ribp -= 91.0;
                        y_pos_ribp -= 34;
                        increase_width_by = 2.7;
                }
                if (specific_drawing >= 121 && specific_drawing <= 127) {
                        my_pixels_height += 168;
                        x_pos_ribp -= 94.5;
                        y_pos_ribp -= 50;
                        increase_width_by = 1.0;
                }
                if (specific_drawing >= 128 && specific_drawing <= 129) {
                        my_pixels_height += 248;
                        x_pos_ribp -= 85.5;
                        y_pos_ribp -= 105;
                        increase_width_by = 0.7;
                }
                if (specific_drawing == 130) {
                        my_pixels_height += 178;
                        x_pos_ribp -= 84.5;
                        y_pos_ribp -= 25;
                        increase_width_by = 0.85;
                }
                if (specific_drawing == 132) {
                        my_pixels_height += 68;
                        x_pos_ribp -= 65.5;
                        y_pos_ribp -= 75;
                        increase_width_by = 1.3;
                }
                if (specific_drawing >= 133 && specific_drawing <= 136) {
                        my_pixels_height += 98;
                        x_pos_ribp -= 97.5;
                        y_pos_ribp -= 15;
                        increase_width_by = 1.5;
                }
                if (specific_drawing >= 137 && specific_drawing <= 140) {
                        my_pixels_height += 123;
                        x_pos_ribp -= 98.5;
                        y_pos_ribp -= 15;
                        increase_width_by = 1.3;
                }
                if (specific_drawing >= 141 && specific_drawing <= 144) {
                        my_pixels_height += 15;
                        x_pos_ribp -= 43.5;
                        y_pos_ribp += 145;
                        increase_width_by = 1.8;
                }
                if (specific_drawing >= 145 && specific_drawing <= 148) {
                        my_pixels_height -= 13;
                        x_pos_ribp -= 78.5;
                        y_pos_ribp += 80;
                        increase_width_by = 5.0;
                }
                if (specific_drawing >= 149 && specific_drawing <= 152) {
                        my_pixels_height += 133;
                        x_pos_ribp -= 76.5;
                        y_pos_ribp += 76;
                        increase_width_by = 1.0;
                }
                if (specific_drawing >= 153 && specific_drawing <= 161) {
                        my_pixels_height += 90;
                        x_pos_ribp -= 96.5;
                        y_pos_ribp -= 10;
                        increase_width_by = 1.6;
                }
                if (specific_drawing >= 163 && specific_drawing <= 166) {
                        my_pixels_height += 160;
                        x_pos_ribp -= 90.5;
                        y_pos_ribp -= 60;
                        increase_width_by = 1.0;
                }
                if (specific_drawing >= 167 && specific_drawing <= 169) {
                        my_pixels_height += 160;
                        x_pos_ribp -= 122.5;
                        y_pos_ribp -= 23;
                        increase_width_by = 1.3;
                }
                if (specific_drawing >= 170 && specific_drawing <= 172) {
                        my_pixels_height += 230;
                        x_pos_ribp -= 111.5;
                        y_pos_ribp -= 20;
                        increase_width_by = 0.9;
                }
                if (specific_drawing == 173) {
                        my_pixels_height += 225;
                        x_pos_ribp -= 94.5;
                        y_pos_ribp -= 15;
                        increase_width_by = 0.8;
                }
                if (specific_drawing == 174) {
                        my_pixels_height += 40;
                        x_pos_ribp -= 78.5;
                        y_pos_ribp -= 48;
                        increase_width_by = 2.0;
                }
                if (specific_drawing == 175) {
                        my_pixels_height += 30;
                        x_pos_ribp -= 69.5;
                        y_pos_ribp -= 38;
                        increase_width_by = 2.0;
                }
                if (specific_drawing == 176 || specific_drawing == 177) {
                        my_pixels_height += 90;
                        x_pos_ribp -= 74.5;
                        y_pos_ribp -= 98;
                        increase_width_by = 1.25;
                }
                if (specific_drawing == 178) {
                        my_pixels_height += 225;
                        x_pos_ribp -= 72.5;
                        y_pos_ribp -= 118;
                        increase_width_by = 0.65;
                }
                if (specific_drawing >= 179 && specific_drawing <= 180) {
                        my_pixels_height += 35;
                        x_pos_ribp -= 66.5;
                        y_pos_ribp -= 37;
                        increase_width_by = 1.9;
                }
                if (specific_drawing >= 183 && specific_drawing <= 187) {
                        my_pixels_height += 15;
                        x_pos_ribp -= 24.5;
                        y_pos_ribp -= 37;
                        increase_width_by = 1.2;
                }
                if (specific_drawing >= 190 && specific_drawing <= 193) {
                        my_pixels_height += 75;
                        x_pos_ribp -= 62.5;
                        y_pos_ribp -= 78;
                        increase_width_by = 1.2;
                }
                if (specific_drawing >= 195 && specific_drawing <= 197) {
                        my_pixels_height += 275;
                        x_pos_ribp -= 62.5;
                        y_pos_ribp -= 88;
                        increase_width_by = 0.8;
                }
            } else {
                if (i_am_a_girl == true) {
                    /** replace bibletar_hats with specific_drawing, I upgraded detection skills, this
                     * variable is more accurate and yes, it knows whether it is for hats, glasses or 
                     * shirt, and etc
                     */
                    // default 
                    increase_width_by = 1.4;
                    if (specific_drawing > 1 && specific_drawing <= 3) {
                        my_pixels_height += 0;
                        x_pos_ribp += 0;
                        y_pos_ribp += 0;
                        increase_width_by = 1.4;
                    }
                    if (specific_drawing == 4) {
                        my_pixels_height += 76;
                        x_pos_ribp -= 62.5;
                        y_pos_ribp -= 83;
                        increase_width_by = 1.2;
                    }
                    if (specific_drawing >= 5 && specific_drawing <= 7) {
                        my_pixels_height += 11;
                        x_pos_ribp -= 93;
                        y_pos_ribp -= 10;
                        increase_width_by = 3.0;
                    }
                    if (specific_drawing >= 8 && specific_drawing <= 9) {
                        my_pixels_height += 25;
                        x_pos_ribp -= 62;
                        y_pos_ribp -= 35;
                        increase_width_by = 3.0;
                    }
                    if (specific_drawing == 10) {
                        my_pixels_height += 55;
                        x_pos_ribp -= 57;
                        y_pos_ribp -= 62;
                        increase_width_by = 1.3;
                    }
                    if (specific_drawing >= 11 && specific_drawing <= 13) {
                        my_pixels_height += 155;
                        x_pos_ribp -= 117;
                        y_pos_ribp -= 32;
                        increase_width_by = 1.4;
                    }
                    if (specific_drawing == 14) {
                        my_pixels_height += 20;
                        x_pos_ribp -= 95;
                        y_pos_ribp -= 32;
                        increase_width_by = 3.0;
                    }
                    if (specific_drawing >= 15 && specific_drawing <= 16) {
                        my_pixels_height += 10;
                        x_pos_ribp -= 70;
                        y_pos_ribp -= 22;
                        increase_width_by = 2.7;
                    }
                    if (specific_drawing == 17) {
                        my_pixels_height += 50;
                        x_pos_ribp -= 70;
                        y_pos_ribp -= 62;
                        increase_width_by = 1.6;
                    }
                    if (specific_drawing == 18) {
                        my_pixels_height += 100;
                        x_pos_ribp -= 63;
                        y_pos_ribp -= 112;
                        increase_width_by = 1.0;
                    }
                    if (specific_drawing >= 19 && specific_drawing <= 20) {
                        my_pixels_height += 120;
                        x_pos_ribp -= 78;
                        y_pos_ribp -= 40;
                        increase_width_by = 1.1;
                    }
                    if (specific_drawing >= 21 && specific_drawing <= 22) {
                        my_pixels_height += 120;
                        x_pos_ribp -= 98;
                        y_pos_ribp -= 15;
                        increase_width_by = 1.3;
                    }
                    if (specific_drawing == 23) {
                        my_pixels_height += 140;
                        x_pos_ribp -= 111;
                        y_pos_ribp -= 15;
                        increase_width_by = 1.3;
                    }
                    if (specific_drawing == 24) {
                        my_pixels_height += 230;
                        x_pos_ribp -= 111;
                        y_pos_ribp -= 20;
                        increase_width_by = 0.9;
                    }
                    if (specific_drawing >= 25 && specific_drawing <= 34) {
                        my_pixels_height += 45;
                        x_pos_ribp -= 67;
                        y_pos_ribp -= 50;
                        increase_width_by = 1.7;
                    }
                    if (specific_drawing == 35) {
                        my_pixels_height += 25;
                        x_pos_ribp -= 73;
                        y_pos_ribp -= 35;
                        increase_width_by = 2.3;
                    }
                    if (specific_drawing == 36) {
                        my_pixels_height += 275;
                        x_pos_ribp -= 63.5;
                        y_pos_ribp -= 90;
                        increase_width_by = 0.8;
                    }
                    if (specific_drawing == 37) {
                        my_pixels_height += 20;
                        x_pos_ribp -= 63;
                        y_pos_ribp -= 30;
                        increase_width_by = 2.25;
                    }
                    if (specific_drawing == 38) {
                        my_pixels_height += 5;
                        x_pos_ribp -= 70;
                        y_pos_ribp -= 5;
                        increase_width_by = 3.0;
                    }
                    if (specific_drawing >= 39 && specific_drawing <= 41) {
                        my_pixels_height += 40;
                        x_pos_ribp -= 200;
                        y_pos_ribp -= 40;
                        increase_width_by = 5.0;
                    }
                    if (specific_drawing >= 42 && specific_drawing <= 44) {
                        my_pixels_height += 80;
                        x_pos_ribp -= 175;
                        y_pos_ribp -= 85;
                        increase_width_by = 3.0;
                    }
                    if (specific_drawing == 45) {
                        my_pixels_height += 100;
                        x_pos_ribp -= 35;
                        y_pos_ribp -= 65;
                        increase_width_by = 1.0;
                    }
                    if (specific_drawing >= 46 && specific_drawing <= 48) {
                        my_pixels_height += 150;
                        x_pos_ribp -= 135;
                        y_pos_ribp -= 60;
                        increase_width_by = 1.5;
                    }
                    if (specific_drawing >= 49 && specific_drawing <= 51) {
                        my_pixels_height += 45;
                        x_pos_ribp -= 125;
                        y_pos_ribp -= 50;
                        increase_width_by = 2.9;
                    }
                }
            }
        }
        // eyes
        if (type_of_drawing == 6) {
            increase_width_by = 4.8;
            x_pos_ribp += 2;
        }
        // eyebrows
        if (type_of_drawing == 7) {
            increase_width_by = 8.3;
        }
        // noses
        if (type_of_drawing == 8) {
            /**sometimes need to add a default so that other coders are developers don't think the nose
             * has disappeared or some of my other code isn't working
             */
            // default
            increase_width_by = 0.5;
            if (specific_drawing == 1 || specific_drawing == 2) {
                increase_width_by = 0.5;
            }
            if (specific_drawing == 3) {
                my_pixels_height += 3;
                increase_width_by = 0.4;
            }
            if (specific_drawing == 4) {
                my_pixels_height -= 18;
                x_pos_ribp += 0;
                y_pos_ribp += 10;
                increase_width_by = 2.0;
            }
            if (specific_drawing == 6) {
                my_pixels_height -= 4;
                x_pos_ribp -= 5;
                y_pos_ribp += 0;
                increase_width_by = 1.0;
            }
            if (specific_drawing == 8) {
                my_pixels_height += 0;
                x_pos_ribp -= 3;
                y_pos_ribp += 0;
                increase_width_by = 1.0;
            }
            if (specific_drawing == 9) {
                my_pixels_height -= 10;
                x_pos_ribp -= 0;
                y_pos_ribp += 7;
                increase_width_by = 0.7;
            }
            if (specific_drawing == 10) {
                my_pixels_height += 0;
                x_pos_ribp += 0;
                y_pos_ribp += 0;
                increase_width_by = 0.44;
            }
            if (specific_drawing == 11 || specific_drawing == 12) {
                my_pixels_height -= 15;
                x_pos_ribp -= 0;
                y_pos_ribp += 13;
                increase_width_by = 1.7;
            }
        }
        // mouths
        if (type_of_drawing == 9) {
            increase_width_by = 3.3;
        }
        // hair
        if (type_of_drawing == 10) {
            /* because depending on the type of hair especially girls hairs, resizing shapes will have to 
            differ by a lot, it will be based off of 2 things, whether the player is male or female as well
            as off of the variable bibletar_hair, it's not just resizing the width that needs to take
            place but in some scenarios even the height as well,
            as of the UPGRADE that took place on August 31, 2026, I will no longer be using the variable bibletar_hair, 
            I will be using the variable specific_drawing */
            if (i_am_a_boy == true) {
                increase_width_by = 3.0;
                if (specific_drawing >= 10 && specific_drawing <= 14) {
                    my_pixels_height += 6;
                    x_pos_ribp -= 20;
                    y_pos_ribp += 7;
                    increase_width_by = 3.1;
                }
                if (specific_drawing >= 15 && specific_drawing <= 20) {
                    my_pixels_height += 65;
                    x_pos_ribp -= 13;
                    y_pos_ribp -= 12;
                    increase_width_by = 1.5;
                }
                if (specific_drawing >= 21 && specific_drawing <= 28) {
                    my_pixels_height += 10;
                    x_pos_ribp -= 4.5;
                    y_pos_ribp -= 0;
                    increase_width_by = 2.6;
                }
                if (specific_drawing >= 36 && specific_drawing <= 42) {
                    my_pixels_height += 27;
                    x_pos_ribp -= 4.5;
                    y_pos_ribp -= 20;
                    increase_width_by = 2.0;
                }
                if (specific_drawing >= 43 && specific_drawing <= 49) {
                    my_pixels_height += 13;
                    x_pos_ribp -= 13.5;
                    y_pos_ribp -= -8;
                    increase_width_by = 2.8;
                }
                if (specific_drawing >= 50 && specific_drawing <= 56) {
                    my_pixels_height += 35;
                    x_pos_ribp -= 48.5;
                    y_pos_ribp -= 5;
                    increase_width_by = 2.5;
                }
                if (specific_drawing == 57) {
                    my_pixels_height += 63;
                    x_pos_ribp -= 15.5;
                    y_pos_ribp -= 25;
                    increase_width_by = 1.53;
                }
                if (specific_drawing >= 58 && specific_drawing <= 63) {
                    my_pixels_height += 63;
                    x_pos_ribp -= 11.5;
                    y_pos_ribp -= 25;
                    increase_width_by = 1.5;
                }
                if (specific_drawing == 64) {
                    my_pixels_height += 33;
                    x_pos_ribp -= 25.5;
                    y_pos_ribp -= 5;
                    increase_width_by = 2.2;
                }
                if (specific_drawing >= 65 && specific_drawing <= 70) {
                    my_pixels_height += 43;
                    x_pos_ribp -= 25.5;
                    y_pos_ribp -= 5;
                    increase_width_by = 2.0;
                }
                if (specific_drawing == 71 || specific_drawing == 72 || specific_drawing == 74 || specific_drawing == 76) {
                    my_pixels_height += -20;
                    x_pos_ribp -= -13;
                    y_pos_ribp -= -115;
                    increase_width_by = 4.9;
                }
                if (specific_drawing == 73 || specific_drawing == 75 || specific_drawing == 77) {
                    my_pixels_height += 90;
                    x_pos_ribp -= 8;
                    y_pos_ribp -= 0;
                    increase_width_by = 1.1;
                }
                if (specific_drawing == 78 || specific_drawing == 80 || specific_drawing == 82 || specific_drawing == 84 || specific_drawing == 86) {
                    my_pixels_height += -3;
                    x_pos_ribp -= -3;
                    y_pos_ribp -= -100;
                    increase_width_by = 3.1;
                }
                if (specific_drawing == 79 || specific_drawing == 81 || specific_drawing == 83 || specific_drawing == 85 || specific_drawing == 87) {
                    my_pixels_height += 100;
                    x_pos_ribp -= 5;
                    y_pos_ribp -= 0;
                    increase_width_by = 1.0;
                }
                if (specific_drawing >= 88 && specific_drawing <= 92) {
                    my_pixels_height += 100;
                    x_pos_ribp -= 5;
                    y_pos_ribp -= 0;
                    increase_width_by = 1.0;
                }
                if (specific_drawing >= 93 && specific_drawing <= 98) {
                    my_pixels_height += 133;
                    x_pos_ribp -= 5;
                    y_pos_ribp -= 3;
                    increase_width_by = 0.8;
                }
                if (specific_drawing >= 99 && specific_drawing <= 104) {
                    my_pixels_height += 233;
                    x_pos_ribp -= 5;
                    y_pos_ribp -= 10;
                    increase_width_by = 0.5;
                }
            } else {
                if (i_am_a_girl == true) {
                    if (specific_drawing >  0 && specific_drawing < 6) {
                        /* my_pixels_height to increase size and increase_width_by is for resizing
                         the width of the image base off of the height *BE CAREFUL!!!!! */
                        my_pixels_height += 81;
                        x_pos_ribp -= 33;
                        y_pos_ribp -= 25;
                        increase_width_by = 1.6;
                    }
                    if (specific_drawing >= 6 && specific_drawing <= 11) {
                        my_pixels_height += 121;
                        x_pos_ribp -= 14;
                        y_pos_ribp -= 60;
                        increase_width_by = 1.0;
                    }
                    if (specific_drawing >= 12 && specific_drawing <= 17) {
                        my_pixels_height += 175;
                        x_pos_ribp -= 17;
                        y_pos_ribp -= 35;
                        increase_width_by = 0.8;
                    }
                    if (specific_drawing >= 18 && specific_drawing <= 23) {
                        my_pixels_height += 133;
                        x_pos_ribp -= 18;
                        y_pos_ribp -= 15;
                        increase_width_by = 1.13;
                    }
                    if (specific_drawing >= 24 && specific_drawing <= 29) {
                        my_pixels_height += 183;
                        x_pos_ribp -= 21;
                        y_pos_ribp -= 0;
                        increase_width_by = 0.83;
                    }
                    if (specific_drawing >= 30 && specific_drawing <= 35) {
                        my_pixels_height += 234;
                        x_pos_ribp -= 25;
                        y_pos_ribp -= 10;
                        increase_width_by = 0.70;
                    }
                    if (specific_drawing >= 36 && specific_drawing <= 41) {
                        my_pixels_height += 204;
                        x_pos_ribp -= 23;
                        y_pos_ribp -= 24;
                        increase_width_by = 0.73;
                    }
                    if (specific_drawing >= 42 && specific_drawing <= 47) {
                        my_pixels_height += 154;
                        x_pos_ribp -= 50;
                        y_pos_ribp -= 15;
                        increase_width_by = 1.2;
                    }
                    if (specific_drawing >= 48 && specific_drawing <= 53) {
                        my_pixels_height += 126;
                        x_pos_ribp -= 17;
                        y_pos_ribp -= 22;
                        increase_width_by = 1.00;
                    }
                    if (specific_drawing >= 54 && specific_drawing <= 60) {
                        my_pixels_height += 180;
                        x_pos_ribp -= 55;
                        y_pos_ribp -= 12;
                        increase_width_by = 1.10;
                    }
                }
            }

        }
        /**careful not to confuse function parameters with variables, that's why I added
         * the _ribp
         */

        my_pixels_width = (my_pixels_height*increase_width_by);
        ctx.drawImage(what_to_draw, x_pos_ribp, y_pos_ribp, my_pixels_width, my_pixels_height);
        /**Don't run the printMeOutSvgFileNumber function for to long, or else it will crash your computer
         */
        // printMeOutSvgFileNumber();
    }
    /** drawing / x_pos / y_pos / size / type, reference lines 29-38 or if that changes reference 
     * function called item_chosen specifcally for closet_section NOT shop_section
     */

    var shift_bibletar_x_over = -950;
    var shift_bibletar_y_over = 0;

    resizeImageByPixels_and_draw(img_background, 980 + shift_bibletar_x_over, 100 + shift_bibletar_y_over, 300, 1);
    resizeImageByPixels_and_draw(img_face, 1067.5 + shift_bibletar_x_over, 145 + shift_bibletar_y_over, 175, 2);
    resizeImageByPixels_and_draw(img_shirt, 1077 + shift_bibletar_x_over, 300 + shift_bibletar_y_over, 100, 3);
    resizeImageByPixels_and_draw(img_eyes, 1115 + shift_bibletar_x_over, 200 + shift_bibletar_y_over, 20, 6);
    resizeImageByPixels_and_draw(img_eyebrows, 1114 + shift_bibletar_x_over, 187 + shift_bibletar_y_over, 12, 7);
    resizeImageByPixels_and_draw(img_mouths, 1139 + shift_bibletar_x_over, 260 + shift_bibletar_y_over, 17, 9);
    resizeImageByPixels_and_draw(img_noses, 1153 + shift_bibletar_x_over, 220 + shift_bibletar_y_over, 30, 8);
    resizeImageByPixels_and_draw(img_glasses, 1150 + shift_bibletar_x_over, 230 + shift_bibletar_y_over, 50, 4);
    resizeImageByPixels_and_draw(img_hair, 1097 + shift_bibletar_x_over, 135 + shift_bibletar_y_over, 44, 10);
    resizeImageByPixels_and_draw(img_hats, 1150 + shift_bibletar_x_over, 140 + shift_bibletar_y_over, 50, 5);

}

function show_my_country() {
    var country_svg = my_country;
    
    /** Instead of having to apply these rules everywhere all over my code, I'm doing it once in the
     * save_country function, that way I don't have to apply this again in different .js files when I need
     * to access the correct country file 
     */

    // if (my_country == "South Africa") {
    //     country_svg == "South_Africa"
    // }
    // if (my_country == "United Arab Emirates") {
    //     country_svg == "United_Arab_Emirates"
    // }
    // if (my_country == "South Korea") {
    //     country_svg == "South_Korea"
    // }
    // if (my_country == "United Kingdom") {
    //     country_svg == "United_Kingdom"
    // }
    // if (my_country == "New Zealand") {
    //     country_svg == "New_Zealand"
    // }


    // black shadow add
    ctx.shadowColor = 'rgb(8, 8, 8)';
    ctx.shadowBlur = 3;
    ctx.shadowOffsetX = 1;
    ctx.shadowOffsetY = 1;

    // Don't touch this
    img_my_country.src = "./images/country_" + country_svg + ".svg";
    ctx.drawImage(img_my_country, 50, 455, 100, 50);

    // black shadow remove
    ctx.shadowColor = "white";
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;
}

function displayTextInfo () {

    // black shadow add
    ctx.shadowColor = 'rgb(8, 8, 8)';
    ctx.shadowBlur = 3;
    ctx.shadowOffsetX = 1;
    ctx.shadowOffsetY = 1;

    var verse_x_pos = 500;
    var verse_y_pos = 700;
    if (canvas.height > verse_y_pos) {
        verse_y_pos = canvas.height - 30;
    }
    ctx.font = "15px Arial";
    ctx.fillStyle = 'rgb(252, 252, 251)';
    ctx.fillText(` Revelation 22:12 "And, behold, I come quickly; and my reward is with me, to give every man according as his work shall be." `, verse_x_pos, verse_y_pos);

    // black shadow remove
    ctx.shadowColor = "white";
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;

}

function draw_account_background() {
    var gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
    /** original color
     * gradient.addColorStop(0, 'rgb(101, 102, 102)');  
     */
    gradient.addColorStop(0, 'rgb(101, 102, 102)');     // Start color (0%)
    // gradient.addColorStop(0.5, 'yellow'); // Middle color (50%)
    if (i_am_a_boy == true) {
        gradient.addColorStop(1, 'rgb(1, 132, 152)');    // End color (100%)
    } else {
        if (i_am_a_girl == true) {
            gradient.addColorStop(1, 'rgb(152, 1, 114)');    // End color (100%)
        }
    }
    
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
}

function figure_out_my_level (amount_of_levels) {
    /** Figures out my level in the game based off of my win rate, automatically evenly distributes
     * out levels display based off of how many level names I have created or exist
     */
    var level_to_return = 1;

    // the highest win rate you can have is 100%
    level_to_return = Math.ceil((((Math.ceil(win_rate))/100) * amount_of_levels));

    if (Number.isInteger(level_to_return)) {
        // do nothing
    } else {
        // if there's some sort of bug, which there shouldn't be, then set level to return to 1
        // example, 0 divided by 0 causes undefined behaviour
        level_to_return = 1;
    }

    if (level_to_return <= 0) {
        level_to_return = 1;
    }

    return level_to_return;
}

function figure_out_my_recent_games_won_and_played () {
    /* The reason we are doing it like this is because imagine if someone has played like 10,000
    games when they were bad, and suddenly they all of sudden start winning all the time, I want
    the win rate to be as accurate possible right, which is why we changed protocols a bit. Yes
    I still display the total amount of games they've played in their lifetime which is just called
    races, but their win rate is not based off of lifetime games won and played, but recent games
    won and played. Remember, add to the end of the array, delete from the start of the array, that's
    what I'm doing in the play.js file */
    // reset variables
    recent_games_played = 0;
    recent_games_won = 0;
    for (let i = 0; i < store_recent_games_played.length; i++) {
        recent_games_played += store_recent_games_played[i];
    }
    for (let i = 0; i < store_recent_games_won.length; i++) {
        recent_games_won += store_recent_games_won[i];
    }
}

function display_my_progress_info() {

    var rec_width = 430;

    // translucent rectangle left side of account page
    ctx.fillStyle = "rgba(12, 12, 12, 0.3)"; 
    ctx.fillRect(0, 0, rec_width, canvas.height);

    var rec_x_pos = rec_width;
    ctx.fillStyle = 'rgb(0, 0, 0)';
    ctx.fillRect(rec_x_pos, 0, 3, canvas.height);

    // black shadow add
    ctx.shadowColor = 'rgb(8, 8, 8)';
    ctx.shadowBlur = 3;
    ctx.shadowOffsetX = 1;
    ctx.shadowOffsetY = 1;

    var score_and_goal_y_pos = 477;
    var score_and_goal_xpos = 170;

    ctx.font = "30px Arial";
    var bolden_text = 2;
    for (let i = 0; i < bolden_text; i++) {
        ctx.fillStyle = 'rgb(0, 0, 0)';
        ctx.fillText("Points: " + my_points, score_and_goal_xpos, score_and_goal_y_pos);
    }
    ctx.fillStyle = 'rgb(253, 253, 253)';
    ctx.fillText("Points: " + my_points, score_and_goal_xpos, score_and_goal_y_pos);

    var goal_points = 100;

    ctx.font = "20px Arial";
    var bolden_text = 2;
    for (let i = 0; i < bolden_text; i++) {
        ctx.fillStyle = 'rgb(0, 0, 0)';
        ctx.fillText("Try to reach " + goal_points + " points!", score_and_goal_xpos, score_and_goal_y_pos + 25);
    }
    ctx.fillStyle = 'rgb(253, 253, 253)';
    ctx.fillText("Try to reach " + goal_points + " points!", score_and_goal_xpos, score_and_goal_y_pos + 25);

    // win rate is showed up to 2 decimal places
    figure_out_my_recent_games_won_and_played();
    win_rate = (Math.round(((recent_games_won/recent_games_played) * 100) * 100))/100;

    /* These are the levels that exist right now, I can add more if I want, figure_out_level will
    automatically adjust by itself, I think 5 levels for now are fine */
    var players_level_display = ["Take me to church!", "Bible Speedster", "Verse Memorizer", "Angelic Wisdom", "Heavenly Knowledge"];
    var my_level = figure_out_my_level(players_level_display.length);
    
    ctx.font = "25px Arial";
    ctx.fillStyle = 'rgb(253, 253, 253)';
    ctx.fillText("Races: " + games_played + "  |  Win Rate: " + win_rate + "%", 30, 580);
    
    ctx.font = "20px Arial";
    ctx.fillText("My Level: " + players_level_display[my_level - 1], 30, 610);

    // black shadow remove
    ctx.shadowColor = "white";
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;

    var bar_x_size = 300;
    var bar_y_height = 30;
    var bar_y_pos = 520;
    var bar_x_pos = 40;

    // black shadow add
    ctx.shadowColor = 'rgb(8, 8, 8)';
    ctx.shadowBlur = 3;
    ctx.shadowOffsetX = 1;
    ctx.shadowOffsetY = 1;

    // goal to reach 100 points
    ctx.fillStyle = 'rgb(245, 6, 6)';
    ctx.fillRect(bar_x_pos, bar_y_pos, bar_x_size, bar_y_height);

    // black shadow remove
    ctx.shadowColor = "white";
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;

    ctx.fillStyle = 'rgb(12, 166, 4)';
    if (my_points <= 100) {
        ctx.fillRect(bar_x_pos, bar_y_pos, (my_points * (bar_x_size/goal_points)), bar_y_height);
    } else {
        // goal has been reached
        ctx.fillRect(bar_x_pos, bar_y_pos, (goal_points * (bar_x_size/goal_points)), bar_y_height);
    }

}

function rotate_box(x, y, width, height, degrees) {

    const date = new Date();
    const second = date.getSeconds();
    
    // 1. Save the current state of the canvas context
    ctx.save();
    // 2. Move the canvas origin (0,0) to the center of where the rectangle will be
    ctx.translate(x + width/2, y + height/2);
    // 3. Rotate the canvas grid (Convert degrees to radians)
    ctx.rotate((degrees * Math.PI) / 180);
    // black shadow add
    ctx.shadowColor = "black";
    ctx.shadowBlur = 2;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;
    // 4. Draw the rectangle centered on the new (0,0) origin
    if (second % 2 == 0) {
        // switches color every second
        ctx.fillStyle = 'rgb(231, 14, 14)';
    } else {
        ctx.fillStyle = 'rgb(25, 231, 14)';
    }
    ctx.fillRect(-width/2, -height/2, width, height);
    // black shadow remove
    ctx.shadowColor = "white";
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;
    // 5. Restore the context to its original state so future drawings aren't rotated
    ctx.restore();


}

var degrees_turn = 0;
function animated_rotation () {
    degrees_turn += 0.8;
    rotate_box(370, 514, 35, 35, degrees_turn);
}

function display_update_and_development_info () {
    /** Always remember that even if you create a Local Variable in JavaScript with the same name
     * as a global variable, local variables always take precedence
     */
    var x_pos = 10;
    var y_pos = 630;
    var box_size_x = 405;
    var box_size_y = 76;
    
    if ((canvas.height - box_size_y) > y_pos) {
        // the update display can never go higher than 630pixels
        y_pos = canvas.height - (box_size_y + 20);
    }
    
    // black shadow add
    ctx.shadowColor = "black";
    ctx.shadowBlur = 10;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;

    // back white background overlay
    var bolden_opacity = 2;
    for (let i = 0; i < bolden_opacity; i++) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
        ctx.fillRect(x_pos - 1, y_pos - 1, box_size_x + 2, box_size_y + 2);
    }
    
    // black shadow remove
    ctx.shadowColor = "white";
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;


    ctx.fillStyle = 'rgba(1, 0, 0, 0.9)';
    ctx.fillRect(x_pos, y_pos, box_size_x, box_size_y);


    ctx.font = "20px Arial";
    ctx.fillStyle = "rgb(255, 255, 255)";
    ctx.fillText("This is the Latest Version of Bible.io", x_pos + 40, y_pos + 20);
    ctx.fillText("This website is Under Massive Construction", x_pos + 10, y_pos + 45);

    ctx.font = "20px Arial";
    ctx.fillStyle = 'rgb(169, 3, 3)';
    ctx.fillText("Stay Tuned!", x_pos + 20, y_pos + 67);

    ctx.font = "20px Arial";
    ctx.fillStyle = 'rgb(3, 169, 6)';
    ctx.fillText("New Updates Underway...", x_pos + 145, y_pos + 67);
}

function displayMouseX_and_MouseY (x, y) {
    if (i_am_a_developer == true) {

        // black shadow add
    ctx.shadowColor = 'rgb(8, 8, 8)';
    ctx.shadowBlur = 3;
    ctx.shadowOffsetX = 1;
    ctx.shadowOffsetY = 1;

    var background_box_x_size = 420;

    ctx.fillStyle = 'rgba(0, 0, 0, 0.9)';
    ctx.fillRect(x - 16, y - 29, background_box_x_size + 2, 42);
    ctx.fillStyle = 'rgba(253, 253, 253, 0.9)';
    ctx.fillRect(x - 15, y - 28, background_box_x_size, 40);
    
    
    ctx.font = "30px Arial";
    ctx.strokeStyle = 'rgb(190, 36, 36)';
    ctx.strokeText("MouseX: " + mouseX + " MouseY: " + mouseY, x, y);
    ctx.fillStyle = 'rgb(190, 36, 36)';
    ctx.fillText("MouseX: " + mouseX + " MouseY: " + mouseY, x, y);
    
    // black shadow remove
    ctx.shadowColor = "white";
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;
    
    }

}


function drawGame() {
    // blue background
    var gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    gradient.addColorStop(0, 'rgb(121, 121, 121)');     // Start color (0%)
    gradient.addColorStop(0.5, 'rgb(163, 163, 163)');
    gradient.addColorStop(1, 'rgb(196, 197, 198)');    // End color (100%)
    // ctx.fillStyle = 'rgb(189, 189, 190)';
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    draw_account_background();
    loadingBox();
    display_my_progress_info();
    myBibletar();
    show_my_country();
    displayTextInfo();
    displayMouseX_and_MouseY(10, 30);
    display_update_and_development_info()

    animated_rotation();

}

// AUTOMATIC SCALE AND WEB ZOOMS FUNCTIONS AND DATA
const standard_bibleio_screen_width_size = JSON.parse(sessionStorage.getItem('standard_bibleio_screen_width_size'));
var scaled_screen_size = false;
var width_of_screen_size;
var scale = 1;
const convert_height_based_off_width = JSON.parse(sessionStorage.getItem('convert_height_based_off_width'));
/* checks at the start, otherwise will jitter when user tries to zoom in or out, and makes 
zooming in or out impossible */
var zoom_in;
if (window.innerWidth <= standard_bibleio_screen_width_size) {
    zoom_in = false;
} else {
    zoom_in = true;
}

function reset_zoom_data_because_user_switched_mobile_or_device_into_portrait_or_landscape_mode () {
    /* Alright, so why do I have to do this, the reason being is because I noticed that when you
    switch your mobile into portrait or landscape mode, you actually need to rescale the 
    zoom because both window.scren.width and window.innerWidth will change making
    the previous zoom inaccurate */
    // reset scaled_screen_size to false
    scaled_screen_size = false;
    // reset scale to default number which is one
    scale = 1;
    /* IMPORTANT!!!!
    only set it to window.innerWidth, if you need to run tests, otherwise it should equal window.screen.width
    */
   if (device_automatically_updates_width_and_height == true) {
        // it updates width to the correct width so I just have to set it to the screen's width
        width_of_screen_size = window.screen.width;
   } else {
        // it doesn't update so I have to update it to width or height when the user rotates their device
       if (landscape_mode == true) {
           width_of_screen_size = window.screen.width;
       } else {
            width_of_screen_size = window.screen.height;
       }
   }
    /* checks at the start, otherwise will jitter when user tries to zoom in or out, and makes 
zooming in or out impossible */
    if (width_of_screen_size <= standard_bibleio_screen_width_size) {
        zoom_in = false;
    } else {
        zoom_in = true;
    }
    /* reset necessary data, ok now you can re call the scale_web_size_based_on_users_pc_or_mobile_width
    function */
    scale_web_size_based_on_users_pc_or_mobile_width();
}

function scale_web_size_based_on_users_pc_or_mobile_width () {
    // this function was originally made in play.js
    /** The goal of this function is to automatically scale the screen size of the user's device
     * to the default average size that it should be for the Bible.io on PC, in landscape mode, however
     * users are still free to zoom in and out via their devices if they want to and if deemed necessary
    */

    /* IMPORTANT!!!!
    only set it to window.innerWidth, if you need to run tests, otherwise it should equal window.screen.width
    */
    if (device_automatically_updates_width_and_height == true) {
        // it updates width to the correct width so I just have to set it to the screen's width
        width_of_screen_size = window.screen.width;
    } else {
        // it doesn't update so I have to update it to width or height when the user rotates their device
        if (landscape_mode == true) {
           width_of_screen_size = window.screen.width;
        } else {
            width_of_screen_size = window.screen.height;
        }
    }
   
    // console.log((window.innerWidth - 2)/(window.innerHeight - 90));  
   
    /* do 2 - scale so that scale acts as 1 at the start and increases the left side of the operator comparison, 
    since I'm no longer do += I'm doing -= */
    if (zoom_in == false) {
        // zoom out
        if (scaled_screen_size == false) {
            /* does it only once upon screen loading, 
            that way zoom in and out on their computer doesn't get broken, but it doesn't matter 
            anymore even if I removed it, unless I changed width_of_screen_size to equal window.innerWidth
            then it would be broken, but I am going to keep it here just in case for some reason
            I need to run more tests because of complaints for users
            */
            // do it while the screen size is smaller than the standard bible.io screen length
            while ((width_of_screen_size*(1/scale)) < standard_bibleio_screen_width_size) {
                // when I decrease the scale, the screen for the body zooms out
                // 0.01 is more accurate than 0.1
                scale -= 0.01;
                // console.log(width_of_screen_size);
            }
        }
        canvas.width = (width_of_screen_size*(1/scale));
        canvas.height = (canvas.width / convert_height_based_off_width);
        // console.log(scale)
    }
    
    if (zoom_in == true) {
        // zoom in
        if (scaled_screen_size == false) {
            /* does it only once upon screen loading, 
            that way zoom in and out on their computer doesn't get broken but it doesn't matter 
            anymore even if I removed it, unless I changed width_of_screen_size to equal window.innerWidth
            then it would be broken, but I am going to keep it here just in case for some reason
            I need to run more tests because of complaints for users
            */
            
            // do it while the screen size is bigger than the standard bible.io screen length
            
            while (width_of_screen_size*(2 - scale) > standard_bibleio_screen_width_size) {
                // when I increase scale, the screen for body zooms in
                // 0.01 makes it more accurate than 0.1
                scale += 0.01;
            }
        }
        canvas.width = (width_of_screen_size*(2 - scale));
        canvas.height = (canvas.width / convert_height_based_off_width);
        
    }

    // set to true at the end so that the zoom in only happens at the very start of the screen loading
    scaled_screen_size = true;


    /* Take note 
    The zoom property accepts positive numbers (where 1 is 100%, 1.5 is 150%, 0.5 is 50%) 
    or percentages (like 150%), plus keywords. A negative number like -3 is out of range, so 
    the style declaration is discarded or falls back to 1, which is why is use multiplication
    for zoom ins, and division for zoom zoom out*/
    document.body.style.zoom = scale;

    // console.log(window.screen.width/window.screen.height);
    // console.log(canvas.height);

    // console.log(window.screen.width);

    /* 
    I want to further explain this function, there are lots of things that I am doing here that can be
    very confusing especially when zooming in and out, you have to be mindful of the fact this function 
    is logical, and works highly accurately, but the way the logic is presented can be confusing. First of
    all, remember that the zooming in and out and scaling the screen size based off of there user's
    screen width is done at the very start, if not then the screen would jitter when they tried zooming
    in or out, when a user zooms out, it is believed that the user has a big computer, so Bible.io will
    scale the screen accordingly and will make the screen size larger, when a user zooms in, it is believed
    that the user has a small screen so it will zoom out accordingly, this is why when a user zooms in or
    out and refreshes it looks like all their efforts to zoom in or out are ignored. READ THE NEXT LINE
    IT IS VERY IMPORTANT
    however that has changed because in javascript there are 2 things called
    window.screen.width and window.innerWidth
    window.screen.width measures the total width of the user's physical monitor, whereas
     window.innerWidth measures the width of the browser's viewable content area (the viewport)

     in simple words this means, window.screen.width is not affected when a user zooms in or out
     while window.innerWidth is affected by it that's the trick, since I have tested everything
     and I know that it works, I can change window.innerWidth to window.screen.width
    */
}

function resizeCanvas() {
    // Sets the internal drawing resolution to the exact window bounds

    // I commented out this because I'm using the scale_web_size function down below
    // canvas.width = window.innerWidth -2;
    // canvas.height = window.innerHeight -90;

    /* canvas size must be set (canvas.width = something a dn canvas.width = something) before 
    anything is drawn on the screen, which happens in the 
    scale_web_size function, I'm calling this function below */
    scale_web_size_based_on_users_pc_or_mobile_width();
    
    /* Note: Changing the canvas size clears the context state. 
    Redraw or call your render function*/

}

function gameLoop() {
    /**Wiping the entire screen clear is important before drawing your next batch */
    resizeCanvas();
    wipeOutEntireScreen();
    drawGame();
    /** All that requestAnimationFrame does it create a forever loop that can help me make
     * games or animations also, you can't control the fps it specifically hooked to match your
     * monitor's physical refresh rate
     */
    requestAnimationFrame(gameLoop);
}

/** Inititalize Dimensions on load */
gameLoop();

// console.log(ctx);