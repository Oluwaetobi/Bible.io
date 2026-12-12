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

var i_am_a_boy = true;
var i_am_a_girl = false;

const canvas = document.getElementById('myCanvas');
const ctx = canvas.getContext('2d');
var i_am_a_developer = false;
const big_text = document.getElementById('big-text');
const questions_wrong_text = document.getElementById('wrong-text');
const top_border = 90;
const side_border = 2;

var box_x_pos = 1;
/* Being able to copy and paste text by using HTML is super important, especially when the text is super long,
that's one thing I like about HTML. As well as it's the core foundation to building websites. */
var play_front_page_text = [];

var my_name = "Unknown Player";
var my_country = "America";
var my_points = 0;
var my_highscores = [0, 0, 0, 0];
var level = 1;
var mouseX = 0;
var mouseY = 0;

var type_of_challenge = 1;
var challenge_selector_x_pos = 740;
var online = 0;

// games played in player's lifetime, also known as "races"
var games_played = 0;

var recent_games_won = 0;
var recent_games_played = 0;
var store_recent_games_played = [0];
var store_recent_games_won = [0];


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

/** Home page is important, because it tells us whether, we are in the main page of play, or the searching for opponents
 * page, or the game page, or the last page for showing correct answers, scores, and etc. And then we go back all the 
 * way to page 1, if they choose to go back, or page 2, if they choose to play again
 */
var home_page = 1;

const friends = {
    /** It is kind of cool to think that most game data can be managed just from the object, just waiting
     * till the day that I get my own servers and we can start pulling that information into here. A real
     * connected, online, massive, multiplayer, Christian video game!!!
     */
    name: ["No Name", "No Name", "No Name", "No Name", "No Name", "No Name", "No Name", "No Name", "No Name", "No Name", "No Name"],
    bibletar: [
        [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    ],
    scroll_y: 0,
    online: ["Offline", "Offline", "Offline", "Offline", "Offline", "Offline", "Offline", "Offline", "Offline", "Offline", "Offline"],
    countries: ["America", "America", "America", "America", "America", "America", "America", "America", "America", "America", "America", "America", "America"],
    points: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
};


var my_cash = 0;
var my_bibletar_svg = [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1];

var timer = 0;
var different_second = 0;

var question_I_got_wrong = [];
var randomQuestion = 1;
const question = document.getElementById('question');
const answer1 = document.getElementById('answer1');
const answer2 = document.getElementById('answer2');
const answer3 = document.getElementById('answer3');
const answer4 = document.getElementById('answer4');

const form = document.getElementById('form');
var my_answer = 0;
var correct_answer = 0;
// this_game_points refers to the points I earned a this a specific game
var this_game_points = 0;
var kicked_out = false;
var game_finished = false;

// var players_in_my_game = 4;

const my_game = {
    // online is always equal to 4 here, represents max amount of players in a room, obsolete but sometimes reference in our program
    online: 4,
    everyones_points: [0, 0, 0, 0],
    /** makes the bar graph move, makes it less choppy and more lively (animation wise) */
    everyone_animate_bar_x: [0, 0, 0, 0],
    /** questions_wrong, let's us know how many questions each player in the game has gotten wrong
     * if you get 5 questions wrong, you automatically become a spectator, and it will show on your
     * box as well
     */
    /* first element always represents me, however on the server it isn't, but because I know my 
    spot in the room, whenver I am requesting data I always order it with mine first and everyone else 
    goes in the order it was on the server */
    questions_wrong: [0, 0, 0, 0],
    countries: ["America", "America", "America", "America"],
    everyones_names: ["Guest Player", "Robot Player", "Robot Player", "Robot Player"],
    bibletar: [
        [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
        [1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1],
        [1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1],
        [1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1],
    ],

    /** I receive data from the room on the Bible.io server, people who press go at around the same time will have the
     * same room number, then I fetch their points, bibletars, and other data and place them inside this object,
     * I will also have to push my information into the server
     */
    my_room: 1,
    // tells me my spot which is equivalent to how many people joined before I did, plus 1
    my_spot: 1,
    // amount of people in your room
    num_of_people_in_room: 1,
    /** Amount of time to wait before the game starts, can change depending on how many people
     * have joined your room, there should also be a max wait time of 30 seconds, that way it doesn't
     * keep searching the world for too long if there's no players
     */
    new_game_wait_time: 10,
    // tells me whether my room is closed or open, 1 is true means room is closed, 0 is false means room is still open
    room_closed: 0,


    // server_source: 'https://bible-io-backend-server.onrender.com',
};
var server_source = 'https://bible-io-backend-server.onrender.com';

// gets important data that I need such as inputting data for whether I am a developer
localStorageAndSessionStorageData();
localhostsource_server_if_i_am_a_developer();
function localhostsource_server_if_i_am_a_developer () {
    /**Alright, so essentially what this function does it sets the server_source url to localhost instead
     * of the actual server, because I mean, if I am a developer I will want to use localhost and not drain
     * out the actual server with requests for practice sessions, software editing or data tweaks
     * 
     * IMPORTANT NOTE: if you are a developer set it to true via, inspect, then application, then change the value
     * of i_am_a_developer
     */
    if (i_am_a_developer == true) {
        server_source = 'http://localhost:3000';
    } else {
        // if the person is not a developer do nothing it is already set to the actual server by default
    }
}

var i_got_first_place = true;

var x_bar_divider = 1;
var bar_graph_rendered_loop = 0;

// there are 3 robot players, for each room
var robot_modes = [0, 0, 0];

const sound = new Audio();
sound.src = "./sounds/sound_incorrect.mp3";

const sound_game_over = new Audio();
sound_game_over.src = "./sounds/sound_incorrect_game_over.mp3";

const sound_search_mode = new Audio();
sound_search_mode.src = "./sounds/searching_sound.mp3";

const sound_on_your_marks = new Audio();
sound_on_your_marks.src = "./sounds/on_your_marks_sound.mp3";

const sound_get_set = new Audio();
sound_get_set.src = "./sounds/get_set_sound.mp3";

const sound_go = new Audio();
sound_go.src = "./sounds/go_sound.mp3";

const sound_race_finished_cheering = new Audio();
sound_race_finished_cheering.src = "./sounds/cheering_race_finished.mp3";

var img_world_map = new Image();
img_world_map.src = "./images/world_map.svg"; // Set source URL
img_world_map.alt = "world map image";

var clock = new Image();
clock.src = "./images/clock.svg"
clock.alt = "clock"

var img_country = new Image();
img_country.src = "./images/country_America.svg"; // Sets default source url
img_country.alt = "country";

var img_countries = new Image();
img_countries.src = "./images/country_America.svg"; // Sets default source url
img_countries.alt = "country";

/**It is very important to understand the purpose of these arrays. On September 18, 2026. I discovered that
 * you could only use ctx.DrawImage to drop multiple of the same images in a for loop, but once you changed
 * the src link for one of the image, that image would not show up. After rigorous trial and error, I
 * figured out a work around method for it by redeclaring a new object in a function. Changing the src
 * link, and then returning the object and storing it inside an array. That way, all the images would
 * have already loaded and I would be able to draw them onto the canvas. Problem solved!!! Glory be to God!!
 */
var img_countries_sources_game = [];
var img_countries_sources_friends = [];

var img_background_sources = [];
var img_face_sources = [];
var img_shirt_sources = [];
var img_glasses_sources = [];
var img_hats_sources = [];
var img_eyes_sources = [];
var img_eyebrows_sources = [];
var img_noses_sources = [];
var img_mouths_sources = [];
var img_hair_sources = [];
var img_prevent_bug_sources = [];


var img_racing_flags = new Image();
img_racing_flags.src = "./images/bibleio_racing_flags.svg"; // Set source URL
img_racing_flags.alt = "flag";

var img_friends_star = new Image();
img_friends_star.src = "./images/bibleio_friends_star_logo.svg"; // Set source URL
img_friends_star.alt = "star";


var img_wrong = new Image();
img_wrong.src = "./images/wrong.svg";
img_wrong.alt = "wrong";



var img_background = new Image();
img_background.src = "./images/background1.svg"; // Set source URL
img_background.alt = "background image";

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

/* I've noticed that there is always a bug with the last declared thing which is img_hair, probably
because of the way that I am storing everything, it's sick, but it seems that it causing buggy problems
for img_hair, so I added img_prevent_bug to be the last, and since I never draw img_prevent_bug,
nobody sees this bug, glory be to God, for giving me understanding on how to evade this bug */
var img_prevent_bug = new Image();
img_prevent_bug.src = "./images/hair_men1.svg"; // Set source URL
img_prevent_bug.alt = "prevent bug image";


form.addEventListener('submit', async (e) => {
    // don't let the form submit otherwise the page will reload
    e.preventDefault();
    var my_answer_input = document.getElementById('my-answer').value; 
    if (my_answer_input.toString().length <= 0) {
        // you need to enter something in order to submit an answer
        submitting_empty_input = true;
        return;
    }
    my_answer = my_answer_input;
    form.reset(); 
    check_if_answer_is_correct(my_answer_input);
    choose_Random_Question();
    submitting_empty_input = false;

});

function form_input_answer_by_clicking (answer_entered_html) {
    /** Another way to enter answers instead of using the keyboard but by clicking */
    my_answer = answer_entered_html;
    form.reset(); 
    check_if_answer_is_correct(answer_entered_html);
    choose_Random_Question();
    submitting_empty_input = false;
}

var submitting_empty_input = false;
function you_did_not_enter_a_value () {
    if (submitting_empty_input == false) {
        // don't run the statements below
        return;
    }
     // black shadow add
    ctx.shadowColor = "black";
    ctx.shadowBlur = 2;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;

    const submission_color = 'rgb(255, 0, 0)';
    const submission_message = "ENTER A VALUE!";

    ctx.font = "30px Arial";
    var bolden_text = 2;
    for (let i = 0; i < bolden_text; i++) {
        ctx.strokeStyle = submission_color;
        ctx.strokeText(submission_message, 1230, 500);
        ctx.fillStyle = submission_color;
        ctx.fillText(submission_message, 1230, 500);
    }
    
    // black shadow remove
    ctx.shadowColor = "white";
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;
}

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

window.addEventListener('wheel', (event) => {
    if (mouseX < 260) {
        friends.scroll_y += event.deltaY;
    }

    /**
    if (event.deltaY > 0) {
         Down
     } else if (event.deltaY < 0) {
         UP
     }
     */
});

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


var automatic_mobile_keyboard_pop_up = true;

window.addEventListener('click', (event) => {
    if (home_page == 1) {
        if (mouseY > 574 && mouseY < 635) {
            if (mouseX > 275 && mouseX < 890) {
                for (let i = 0; i < my_highscores.length; i++) {
                    const spacing_between_level_boxes = 150;
                    var levels_width = 110;
                    if (mouseX > (300 + (i * spacing_between_level_boxes)) && mouseX < (300 + levels_width + (i*spacing_between_level_boxes))) {
                        level = (i+1);
                    }
                }
            }
        }
    }
    if (home_page == 3) {
        const time_alloted_for_each_game = 60;
        if ((time_alloted_for_each_game - timer) <= 60 && (time_alloted_for_each_game - timer) >= 1) {
            // if inside the input is pressed, set it to true or else false
            if (mouseX >= 1246 && mouseX <= 1449 && mouseY >= 510 && mouseY <= 634) {
                // turns on mobile keyboard
                automatic_mobile_keyboard_pop_up = true;
            } else {
                // turns off mobile keyboard
                set_mobile_keyboard_to_off();
            }
        } 
    }
})

function set_mobile_keyboard_to_off() {
    // called from HTML file as well as JavaScript file namely, play.html and play.js
    const time_alloted_for_each_game = 60;
    // don't erase these extra constraints because it's also called from HTML and the constraints aren't there
    if ((time_alloted_for_each_game - timer) <= 60 && (time_alloted_for_each_game - timer) >= 1) {
        automatic_mobile_keyboard_pop_up = false;
    }
}

function change_type_of_challenge(type_of_challenge_html) {
    type_of_challenge = type_of_challenge_html;
}

function store_most_recent_games_won_and_played_in_array () {
    /** Important Notes:
     * It is essential and important that you remember, you push to the end and delete from the front,
     * otherwise it won't even be recent anymore, if you push and delete fromt he same side, nothing will
     * be recent, I'm not sure how to explain that, I think it's sort of just common sense
     */
    // maximum amount of information we'll store in the arrays
    const max_amount_of_storage = 300;
    
    store_recent_games_played.push(1);

    if (i_got_first_place == true) {
        store_recent_games_won.push(1);
    } else {
        store_recent_games_won.push(0);
    }

    // get rid of the first elements if you are storing too much information
    while (store_recent_games_played.length > max_amount_of_storage) {
        store_recent_games_played.splice(0, 1);
    }
    while (store_recent_games_won.length > max_amount_of_storage) {
        store_recent_games_won.splice(0, 1);
    }
}

function check_if_I_got_first_place () {
    // check if I got first place in the game
    for (let i = 1; i < my_game.online; i++) {
        if (this_game_points <= my_game.everyones_points[i]) {
            i_got_first_place = false;
        }
    }

    if (i_got_first_place == true) {
        /** I have to reset it again here to 10, because the other declaration only does it once
         * the button continue has been pressed, and I need it to show the correct bonus money
         * for the alert, which happens before the continue button is pressed
         */
        bonus_money = 10;
    }
}

function store_data_for_games_history () {
    var history_data;
    var history_parts_names = [];
    var history_parts_points = [];
    for (let i = 0; i < global_scope_players_places_organized.length; i++) {
        history_parts_names.push(my_game.everyones_names[global_scope_players_places_organized[i]]);
        history_parts_points.push(Math.round(my_game.everyones_points[global_scope_players_places_organized[i]]));
    }
    history_data = history_parts_names[0] + ": " +  history_parts_points[0] + ",  " + history_parts_names[1] + ": " +  history_parts_points[1] + ",  " + history_parts_names[2] + ": " +  history_parts_points[2] + ",  " + history_parts_names[3] + ": " +  history_parts_points[3];
    return history_data;
}

function put_game_history_data_into_table (index) {
    const tableBody = document.querySelector("#table-history-design tbody")
    // Create and append a new row (-1 adds it to the end, and 0 adds it to the top)
    const tr = tableBody.insertRow(0);
    // Create and append new cells to that row
    const cell1 = tr.insertCell(0);
    const cell2 = tr.insertCell(1);
    const cell3 = tr.insertCell(2);
    const cell4 = tr.insertCell(3);
    const cell5 = tr.insertCell(4);
    const cell6 = tr.insertCell(5);
    const cell7 = tr.insertCell(6);
    // Add text to the cells
    cell1.textContent = (index + 1);
    cell2.textContent = my_history.games_history[index][0];
    cell3.textContent = my_history.games_history[index][1];
    cell4.textContent = my_history.games_history[index][2];
    cell5.textContent = my_history.games_history[index][3];
    cell6.textContent = my_history.games_history[index][4];
    cell7.textContent = my_history.games_history[index][5];
}

function format_colors_properly_for_history_game_logs() {
    // format colors properly
    const tableBody = document.querySelectorAll("#table-history-design tbody td");
    const cells_in_each_row = 7;
    tableBody.forEach((td, index)=> {
        if (index % cells_in_each_row == 0) {
            // num
        }
        if (index % cells_in_each_row == 1) {
            // result
            if (td.textContent == "Defeat") {
                // red for defeat
                td.style.backgroundColor = 'rgb(209, 0, 0)';
            } else {
                // green for victory
                td.style.backgroundColor = 'rgb(3, 197, 0)';
            }
        }
        if (index % cells_in_each_row == 2) {
            // names & scores
        }
        if (index % cells_in_each_row == 3) {
            // level played
            if (td.textContent == 1) {
                td.style.backgroundColor = 'rgb(0, 255, 17)';
            } else if (td.textContent == 2) {
                td.style.backgroundColor = 'rgb(255, 238, 0)';
            } else if (td.textContent == 3) {
                td.style.backgroundColor = 'rgb(255, 8, 0)';
            }
        }
        if (index % cells_in_each_row == 4) {
            // # Players
            if (td.textContent <= 1) {
                td.style.backgroundColor = 'rgb(255, 255, 0)';
            } else {
                td.style.backgroundColor = 'rgb(0, 255, 255)';
            }
        }
        if (index % cells_in_each_row == 5) {
            // # questions I got wrong
            if (td.textContent == 0) {
                td.style.backgroundColor = 'rgb(0, 255, 13)';
            } else if (td.textContent == 1) {
                td.style.backgroundColor = 'rgb(119, 255, 0)';
            }
            else if (td.textContent == 2) {
                td.style.backgroundColor = 'rgb(255, 255, 0)';
            }
            else if (td.textContent == 3) {
                td.style.backgroundColor = 'rgb(255, 221, 0)';
            }
            else if (td.textContent == 4) {
                td.style.backgroundColor = 'rgb(255, 145, 0)';
            }
            else if (td.textContent == 5) {
                td.style.backgroundColor = 'rgb(255, 0, 0)';
            }
        }
    })

    const tableBody_again = document.querySelectorAll("#table-history-design tbody tr");
    const odd_row_color = 'rgb(244, 244, 244)';
    const even_row_color = 'rgb(203, 203, 203)';
    tableBody_again.forEach((tr, index)=> {
        if (index % 2 == 0) {
            // num
            tr.style.backgroundColor = even_row_color;
        } else {
            tr.style.backgroundColor = odd_row_color;
        }
    })
}

place_games_history_data_into_table_and_format_properly();
function place_games_history_data_into_table_and_format_properly() {
    for (let i = 0; i < my_history.games_history.length; i++) {
        put_game_history_data_into_table(i);
    }
    format_colors_properly_for_history_game_logs();
}

function update_Data_And_Continue_Game() {
    timer = 1;
    games_played += 1;

    check_if_data_in_backup_history_needs_to_be_reset();

    store_most_recent_games_won_and_played_in_array();

    // update my highscore for the level
    if (this_game_points > my_highscores[level - 1]) {
        // if I beat my highscore then don't forget to give me extra cash
        my_highscores[level - 1] = this_game_points;
        my_cash += 5;
        /** I don't think I want to tell the user that they got 5 dollars for beating their highscore
         * or else they'll start abusing the game
         */
        bonus_money = 5;
    } else {
        my_cash += 1;
    }

    const games_history_data = store_data_for_games_history();

    // if I got first place in the game, I get extra cash
    if (i_got_first_place == true) {
        my_cash += 10;
        bonus_money = 10;
        my_history.games_history.push(["Victory", games_history_data, level, my_game.num_of_people_in_room, my_game.questions_wrong[0], my_game.everyones_points[0]])
    } else {
        my_history.games_history.push(["Defeat", games_history_data, level, my_game.num_of_people_in_room, my_game.questions_wrong[0], my_game.everyones_points[0]])
    }

    // updates my total points
    my_points += this_game_points;
    // back up points, check if the variable exists first
    if (my_history.my_points !== undefined) {
        my_history.my_points += this_game_points;
    }
    // back up highscores on all levels, check if the variable exists first
    if (my_history.my_highscores !== undefined) {
        for (let i = 0; i < my_highscores.length; i++) {
            if (my_history.my_highscores[i] < my_highscores[i]) {
                my_history.my_highscores[i] = my_highscores[i];
            }
        }
    }

    // save all data to local storage
    save_Data_to_Local_or_Session_Storage();


    erase_bibletar_objects_from_my_array();
    // set home page back to main screen
    home_page = 1;

    // send my data to the hall_of_fame_section of the Bible.io Server
    makePost_or_Patch_Request_hall_of_fame();

    // free up log memory
    console.clear();
    console.warn("The console was cleared to free up memory space");

    // update games history log
    put_game_history_data_into_table((my_history.games_history.length) - 1);
    format_colors_properly_for_history_game_logs();

}

async function makePost_or_Patch_Request_hall_of_fame() {
    /** Upon finishing the game, if save & continue is pressed this will Send the Bible.io Server data
     *  for the hall of fame including my points, name
     * country, and bibletar, now I might be on the hall of fame */
    
    /** MORE IMPORTANT NOTES:
     * Don't ever place this in requestanimationframe loop, this will overwhelm the server, you can call this,
     * max every 3 seconds
     */
    const url = server_source;
    
    
    /* element 1 tells the server which part of the object to change, element 2 tells the server what to change it to,
    you can have as many elements as you want that are necessary, but remember if you are not changing the amount
    of people online or requesting to clean up the room, player's room must come first, then player's spot, 
    and then all other additional information, */
    const req_data = ["hall_of_fame", my_country, my_name, my_points, my_bibletar_svg];
    
    try {
        const response = await fetch(url, {
        method: 'PATCH', // Specify the HTTP method
        headers: {
            'Content-Type': 'application/json' // Inform the server about the data format
        },
        body: JSON.stringify(req_data) // Convert the JavaScript object into a JSON string
        });
        
        if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
        }
        
        const data = await response.json(); // Parse the JSON response from the server
        console.log(data);
        /* I don't know why, but for some reason, data.online cannot be accessed 
        in the hall of fame patch request call */
        // online = data.online;
    } catch (error) {
        console.error('Error making PATCH request:', error.message);
    }
}


async function makeA_Patch_Request_figure_out_how_many_people_are_online() {
  /** This function is used to retrieve figure out how many people are online, it was ORIGINALLY
   * A GET REQUEST, but it was consuming too much overhead and bandwidth, and I was barely even
   * using any of the data I sent back over the internet
   */
  const url = server_source;

    /* don't write "online" or else the server will attempt to add to the online based off of our code
    write, "get_online" instead */
    const req_data = ["get_online"];

  try {
    const response = await fetch(url, {
      method: 'PATCH', // Specify the HTTP method
      headers: {
          'Content-Type': 'application/json' // Inform the server about the data format
      },
      body: JSON.stringify(req_data) // Convert the JavaScript object into a JSON string
    });
    
    
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();
    // console.log('Data received:', data.bibletar);
    console.log("Date Received: " , data);
    online = data.online;
    /** I have to put this function in here, that way I am actually waiting until I get the online number
     * before I proceed with the measures and calculations, that's what await means, it pauses any other 
     * code inside the function until it receives a response that is what response.ok does, I mean apart
     * from it failing due to network failure with fetch already does on it's own, it also fails if there
     * is a server error represented by a http status of 500-599 and a client error of 400-499
     */
    online_measures_and_rules();
  } catch (error) {
    console.error('Error making GET request:', error);
  }


}

async function makePost_or_Patch_Request_online() {
  /** increment online players by 1 */
  
  /** MORE IMPORTANT NOTES:
   * Don't ever place this in requestanimationframe loop, this will overwhelm the server, you can call this,
   * max every 3 seconds
  */
 const url = server_source;
  
  
  /* element 1 tells the server which part of the object to change, element 2 tells the server what to change it to,
  you can have as many elements as you want that are necessary, but remember if you are not changing the amount
  of people online or requesting to clean up the room, player's room must come first, then player's spot, 
  and then all other additional information, */
  const req_data = ["online", 1];
  
  try {
    const response = await fetch(url, {
      method: 'PATCH', // Specify the HTTP method
      headers: {
        'Content-Type': 'application/json' // Inform the server about the data format
      },
      body: JSON.stringify(req_data) // Convert the JavaScript object into a JSON string
    });
    
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }
    
    const data = await response.json(); // Parse the JSON response from the server
    console.log(data);
    online = data.online;
  } catch (error) {
    console.error('Error making PATCH request:', error.message);
  }
}

function allowed_to_increment_online_if_the_user_is_not_spamming() {
    /** It's easy to repress the play buttton in the header multiple times and spam increment the online num, 
     * my job is to prevent that from happening
     */
    makePost_or_Patch_Request_online();
    spamming_online = 1;
    sessionStorage.setItem('spamming_online', JSON.stringify(spamming_online));
}

function reset_spamming_online_to_false () {
    /** Sometimes the server might shutdown randomly or just disconnect, that way if you've been
     * on the website for sometime, and you repress on play again the online number will increment
     * because whenever the server shutdown or is down, the online number gets set back to 0 by default
     */
    spamming_online = 0;
    sessionStorage.setItem('spamming_online', JSON.stringify(spamming_online));
}

var spamming_online = JSON.parse(sessionStorage.getItem('spamming_online'));
makeA_Patch_Request_figure_out_how_many_people_are_online();
function online_measures_and_rules () {
    if (spamming_online) {
        // if the variable has a value
        console.log(online);
        if (online > 0) {
            if (spamming_online == 0 || spamming_online < 0) {
                allowed_to_increment_online_if_the_user_is_not_spamming();
            } else {
                // the user is spamming the online number, 0 represents false, 1 represents true
            }
        } else {
            allowed_to_increment_online_if_the_user_is_not_spamming();
        }
    } else {
        allowed_to_increment_online_if_the_user_is_not_spamming();
    }
}




function randomRobotModes() {
    /** I scrapped rounding points, that's done in the final display of the text. This upgrade actually
     * benefits the game and increases a gives a higher probability of different possibilities
     * and outcomes, yay!!!
     */

    /** The higher the variable play_easier, the easier it is to beat the robot players, this variable
     * controls their difficulty level, I think 13 is the sweet spot
     */
    const play_easier = 13;
    // each level, robot players get slower
    const robot_game_mode = play_easier * level;
    if (level == 1) {
        // robot_modes[0] = ((Math.floor(Math.random() * 5) + 1)/10);
        // robot_modes[1] = ((Math.floor(Math.random() * 5) + 1)/10);
        // robot_modes[2] = ((Math.floor(Math.random() * 5) + 1)/10);
        robot_modes[0] = (((Math.random() * 5) + 1)/robot_game_mode);
        robot_modes[1] = (((Math.random() * 5) + 1)/robot_game_mode);
        robot_modes[2] = (((Math.random() * 5) + 1)/robot_game_mode);
    } else if (level == 2) {
        robot_modes[0] = (((Math.random() * 5) + 1)/robot_game_mode);
        robot_modes[1] = (((Math.random() * 5) + 1)/robot_game_mode);
        robot_modes[2] = (((Math.random() * 5) + 1)/robot_game_mode);
    } else if (level == 3) {
        robot_modes[0] = (((Math.random() * 5) + 1)/robot_game_mode);
        robot_modes[1] = (((Math.random() * 5) + 1)/robot_game_mode);
        robot_modes[2] = (((Math.random() * 5) + 1)/robot_game_mode);
    } else if (level == 4) {
        robot_modes[0] = (((Math.random() * 5) + 1)/robot_game_mode);
        robot_modes[1] = (((Math.random() * 5) + 1)/robot_game_mode);
        robot_modes[2] = (((Math.random() * 5) + 1)/robot_game_mode);
    }

    
    function randomRobotBibletars() {
        // console.log("hello")
        for (let i = 1; i < my_game.online; i++) {
            for (let j = 0; j < my_game.bibletar[i].length; j++) {
                if (j == 0) {
                    // male or female
                    my_game.bibletar[i][j] = (Math.floor(Math.random() *2) + 1);
                }
                if (j == 1) {
                    // background
                    my_game.bibletar[i][j] = 0;
                }
                if (j == 2) {
                    // face
                    my_game.bibletar[i][j] = 0;
                }
                if (j == 3) {
                    // shirt 
                    my_game.bibletar[i][j] = (Math.floor(Math.random() *7) + 1);
                }
                if (j == 4) {
                    // glasses
                    my_game.bibletar[i][j] = (Math.floor(Math.random() *3) + 1);
                }
                if (j == 5) {
                    // hats
                    my_game.bibletar[i][j] = (Math.floor(Math.random() *3) + 1);
                }
                if (j == 6) {
                    // eyes
                    my_game.bibletar[i][j] = (Math.floor(Math.random() *20) + 1);
                }
                if (j == 7) {
                    // eyebrows
                    my_game.bibletar[i][j] = (Math.floor(Math.random() *5) + 1);
                }
                if (j == 8) {
                    // noses
                    my_game.bibletar[i][j] = (Math.floor(Math.random() *12) + 1);
                }
                if (j == 9) {
                    // mouths
                    my_game.bibletar[i][j] = (Math.floor(Math.random() *12) + 1);
                }
                if (j == 10) {
                    // hair
                    my_game.bibletar[i][j] = (Math.floor(Math.random() *60) + 1);
                }
            }
        }
    }
    function put_robots_data_and_info_back_into_game_object () {
        /** Controls names, countries, and other data for Robot players, replaces the data in the game object
         * each game, obviously because this function is in randomRobotModes() which is only
         *  called when no one is online, so, all this stuff only happens when you're the only one online
         */
        var robot_numbers = [];
        const starting_number = 200;
        const ending_number = 10000;

        for (let i = 0; i < 3; i++) {
            robot_numbers.push(Math.round((Math.random() * ending_number) + starting_number));
        }

        for (let i = 1; i < 4; i++) {
            my_game.countries[i] = "America";
            my_game.everyones_names[i] = ("Robot " + robot_numbers[i - 1].toString());
            my_game.questions_wrong[i] = 0;

        }
    }
    randomRobotBibletars();
    put_robots_data_and_info_back_into_game_object();
}

/** Needs to happen at the start, key to helping with display of friends */
erase_bibletar_objects_from_my_array();
function erase_bibletar_objects_from_my_array () {
    /** It is important to note that in JavaScript, once you have erased all ways to access a specific
     * object, the object itself gets deleted. And that is the only way to delete the object itself.
     * If you try to use the declaration delete on an object, it will only delete the specific reference,
     * not the object itself
     */
    img_background_sources.length = 0;
    img_face_sources.length = 0;
    img_shirt_sources.length = 0;
    img_glasses_sources.length = 0;
    img_hats_sources.length = 0;
    img_eyes_sources.length = 0;
    img_eyebrows_sources.length = 0;
    img_noses_sources.length = 0;
    img_mouths_sources.length = 0;
    img_hair_sources.length = 0;
    img_prevent_bug_sources.length = 0;
}

async function makeA_Patch_Request_entered_waiting_room_data() {
    /* is called only once upon the FIRST TIME YOU ENTERED THE ROOM! Figures out which room I'm in as well as 
    my spot too, this was ORIGINALLY a GET REQUEST, but I changed it to a PATCH requeste because
    the GET REQUEST is taking too much overhead and bandwidth and takes too long to respond, and the
    data here is crucial for subsequent function calls in the waiting room. As soon as I click the 
    go button I need to know ASAP which room I'm in, an delay can cause wrong information to be passed
    across the internet and cause rooms to be jambled and set up with the wrong people inside */
  
  const url = server_source;

  // get the room number as quickly as possible CRUCIAL DATA
  var req_data = ["get_room_ASAP"];

  try {
    const response = await fetch(url, {
      method: 'PATCH', // Specify the HTTP method
      headers: {
          'Content-Type': 'application/json' // Inform the server about the data format
      },
      body: JSON.stringify(req_data) // Convert the JavaScript object into a JSON string
    });
    
    
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    const data = await response.json();
    
    // console.log(data);
    // can leave this, after all, I want the amount of people online to always be accurate
    online = data.online;

    if (level == 1) {
        my_game.my_room = data.room_level1;
    } else if (level == 2) {
        my_game.my_room = data.room_level2;
    } else if (level == 3) {
        my_game.my_room = data.room_level3;
    } else if (level == 4) {
        my_game.my_room = data.room_level4;
    }
    var my_room = (my_game.my_room - 1);
    my_game.my_spot = (data.amount_of_people_in_room[my_room] + 1);

    my_game.room_closed = data.closed_rooms[my_room];

    makePost_or_Patch_Request_waiting_room_edits();
    
    
  } catch (error) {
    console.error('Error making GET request:', error);
  }

  console.log("If there was no error in the GET request, the game should be fully prepared and all data should have by this time already been retrieved! Please note that this does NOT mean that the request was successful, it just means that the fetch has ended");
  game_is_prepared = true;
}


async function makePost_or_Patch_Request_waiting_room_edits() {
  /** edits data for waiting room upon joining, send your info to the Bible.io Server, such as name, country,
   * bibletar, and amoount of people in your room, also sets max wait time in waiting room too
   */
  
  /** MORE IMPORTANT NOTES:
   * Don't ever place this in requestanimationframe loop, this will overwhelm the server, you can call this,
   * max every 3 seconds
  */
 const url = server_source;
  
  
  /* element 1 tells the server which part of the object to change, element 2 tells the server what to change it to,
  you can have as many elements as you want that are necessary, but remember if you are not changing the amount
  of people online or requesting to clean up the room, player's room must come first, then player's spot, 
  and then all other additional information, */
  var req_data = ["players_room", my_game.my_room, "players_spot", my_game.my_spot, "names", my_name, "countries", my_country, "bibletars", my_bibletar_svg, "amount_of_people_in_room", my_game.my_spot];
    
    var seconds_to_wait_in_room = 10;
    if (online >= 10) {
        /** If there's lots of people online then I will wait extra maximum wait time to  try and connect with them */
        seconds_to_wait_in_room = 30;
    } else if (online >= 2) {
        /** If there's people online apart from me, then I want to wait to have an extra maximum wait time to 
         * try and connect with them */
        seconds_to_wait_in_room = 20;
    } else {
        /** If I'm the only one online, there's not point of waiting a long time to connect, because there's
         * nobody to connect with
         */
        seconds_to_wait_in_room = 6;
    }

    req_data.push("new_game_wait_time");
    req_data.push(seconds_to_wait_in_room);

  try {
    const response = await fetch(url, {
      method: 'PATCH', // Specify the HTTP method
      headers: {
        'Content-Type': 'application/json' // Inform the server about the data format
      },
      body: JSON.stringify(req_data) // Convert the JavaScript object into a JSON string
    });
    
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }
    
    const data = await response.json(); // Parse the JSON response from the server
    console.log(data);

    
    


  } catch (error) {
    console.error('Error making PATCH request:', error.message);
  }
}

function delete_countries_and_bibletars () {
    // sets the array to a length of zero, deletes old data
    img_countries_sources_game.length = 0;
    img_countries_sources_friends.length = 0;
    erase_bibletar_objects_from_my_array();
}

var game_is_prepared = false;
function prepare_the_game () {
    /* the game is not prepared until makeA_Patch_Request_entered_waiting_room_data has finished 
    receiving all it's data, until then, acting on any information can cause bugs and problems, they're
    hard to notice sometimes, but believe me, they are there, the most important bug would be that
    my_game.room_closed wouldn't be accurate, and we might start a game early, because the only time
    that variable is updated is in that entered_waiting_room_data function */
    game_is_prepared = false;
    print_corrupted_image_alert = 0;
    submitting_empty_input = false;
    // default set to 1
    my_game.num_of_people_in_room = 1;
    var img_country_svg = "./images/country_" + my_country + ".svg";
    img_country.src = img_country_svg;
    reset_size_of_world_coordinates();
    add_you_got_nothing_wrong = true;
    i_got_first_place = true;
    bonus_money = 0;
    show_accomplishment = true;
    timer = 0;
    this_game_points = 0;
    my_game.countries[0] = my_country;
    my_game.everyones_names[0] = my_name;
    kicked_out = false;
    game_finished = false;
    questions_wrong_text.textContent = ``;
    // resets it each game
    question_I_got_wrong = [];
    my_game.questions_wrong[0] = 0;
    
    for (let i = 0; i < my_game.everyones_points.length; i++) {
        // reset everyone's points
        my_game.everyones_points[i] = 0;
        my_game.everyone_animate_bar_x[i] = 0;
    }
    
    home_page = 2;
    
    x_bar_divider = 1;
    already_sent_back = false;
    sent_back_times = 0;
    bar_graph_rendered_loop = 0;
    play_front_page_text[0] = 0;

    
    delete_countries_and_bibletars();
    
    // sets bibletar for my_game object to my_bibletar_svg
    for (let i = 0; i < my_game.bibletar[0].length; i++) {
        my_game.bibletar[0][i] = my_bibletar_svg[i];
    }
    
    makeA_Patch_Request_entered_waiting_room_data();
    
}

function startGame() {
    print_corrupted_image_alert = 0;
    audience_already_clapped = false;
    delete_countries_and_bibletars();
    home_page = 3;
    
    if (my_game.num_of_people_in_room <= 1) {
        randomRobotModes();
    }
}

function wipeOutEntireScreen() {
    ctx.clearRect(0,0, canvas.width, canvas.height);
    if (home_page != 1) {
        // When I keep erasing and rewriting it, I can't copy and paste the text
        big_text.innerText = '';
    }
}

function save_Data_to_Local_or_Session_Storage() {
    if (corrupted_data == true) {
        /* if the data has been corrupted, I can't save it again, or else me deleting the item from local
        storage becomes futile, the deeper and explained reason why I can't save it again is because
        I've just loaded the data into the object already meaning that even though I removed the
        item from local storage I would be resaving the corrupted data in my object back into
        localstorage again making the intial deletion futile and worthless!! */
        return;
    }
    /**IMPORTANT!!!!! Only call this function when there is new data that needs to be saved */

    /**Since my_points and my_highscore are not strings, we must first of all convert them to
     * strings because local storage and session storage can only store data as strings
     * 
     * To store arrays, objects, or integers as strings, we must first of all convert
     * them into a JSON string, when we want to read them we must convert them back (parse).
     */

    /**An another important note:
     * Why are we not storing points or highscores locally, well because then they'll never 
     * reset, unless we actually clear the local storage like so
     * localStorage.removeItem('my_name'); or localStorage.removeItem('my_points')
     * but we won't want to do that. Local Storage stores indefinitely, sessionStorage however
     * only stores it while the tab is still open, so if you close the tab, then points for the day
     * should reset. I just realized wait a second, my highscore should also be stored indefinitely,
     * but well change it to local storage once, the levels work properly
     */

    /**Don't save stuff that don't need to be saved in this section, for example, I don't
     * edit my bibletar in the play section of Bible.io, so why would I need to save that here,
     */

    /* If you don't know what the code below does use this as a reference:
    https://youtu.be/rGYoWJ398lI?si=RC4i8SWUHxv-9cTV
        */
    function setCookieUntilEndOfDay(name, value) {
        const now = new Date();

        // Create a date object set to 11:59:59 PM of the current day
        const endOfDay = new Date (
            now.getFullYear(),
            now.getMonth(),
            now.getDate(),
            23, 59, 59
        );

        // Format the date to the required UTC string
        const expires = "expires=" + endOfDay.toUTCString();
        document.cookie = name + "=" + value + ";" + expires;
    }

    // going to store these cookies until the end of the day, cookies don't work on localhost
    setCookieUntilEndOfDay("my_points", encodeURIComponent(JSON.stringify(my_points)));
    setCookieUntilEndOfDay("my_highscores", encodeURIComponent(JSON.stringify(my_highscores)));

    
    localStorage.setItem('games_played', JSON.stringify(games_played));
    localStorage.setItem('store_recent_games_played', JSON.stringify(store_recent_games_played));
    localStorage.setItem('store_recent_games_won', JSON.stringify(store_recent_games_won));
    localStorage.setItem('my_history', JSON.stringify(my_history));
    localStorage.setItem('my_cash', JSON.stringify(my_cash));
    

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


    /** I use this function to read out my local and Session Storage Data, (get it) */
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
        // console.log("my_country: " + (typeof my_country));
        // console.log("my_country: " + my_country);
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

function displayMouseX_and_MouseY (x, y) {
    if (i_am_a_developer == true) {

        // black shadow add
        ctx.shadowColor = "black";
        ctx.shadowBlur = 1;
        ctx.shadowOffsetX = 2;
        ctx.shadowOffsetY = 2;

        var background_box_x_size = 360;

        ctx.fillStyle = 'rgba(0, 0, 0, 0.9)';
        ctx.fillRect(x - 16, y - 29, background_box_x_size + 2, 42);
        ctx.fillStyle = 'rgba(253, 251, 251, 0.9)';
        ctx.fillRect(x - 15, y - 28, background_box_x_size, 40);
    
    
        // black shadow remove
        ctx.shadowColor = "white";
        ctx.shadowBlur = 0;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;


        // black shadow add
        ctx.shadowColor = "black";
        ctx.shadowBlur = 1;
        ctx.shadowOffsetX = 1;
        ctx.shadowOffsetY = 1;

        ctx.font = "25px Arial";
        ctx.fillStyle = 'rgb(190, 36, 36)';
        ctx.fillText("MouseX: " + mouseX + " MouseY: " + mouseY, x, y);

        // black shadow remove
        ctx.shadowColor = "white";
        ctx.shadowBlur = 0;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;
    }

}

function titleText() {
    if(play_front_page_text.length < 20) {
        play_front_page_text.push(0);
    }

    // Bible.io Live Text
    if (play_front_page_text[0] == 0) {
        // When I keep erasing and rewriting it, I can't copy and paste the text, that's why I'm doing this
        big_text.innerText = 'Bible.io LIVE';
        play_front_page_text[0] +=1;
    } else {
        // do nothing
    }
    // console.log(big_text.innerText);
}

function loadingBox() {
    /**I plan to use this loading box on the page that shows when connecting players with other players
     * when the player or user is trying to get the game started
     */
    // looading box
    ctx.fillStyle = 'rgba(255, 26, 104, 1)';
    ctx.fillRect(50 + box_x_pos, canvas.height - 100, 50, 50);
    
    box_x_pos += 3;
    if (box_x_pos > canvas.width) {
        box_x_pos = -50;
    }

}


function friendsBoard() {

    if (i_am_a_developer == true) {
        /** set first friend's bibletar to my bibletar, that way I don't have
         * to enter the game before I see if the sizing, x, and y coorindates for everything is correct
         */
        for (let i = 0; i < my_bibletar_svg.length; i++) {
            friends.bibletar[0][i] = my_bibletar_svg[i];
        }
    }
    
    var board_x_size = 260;

    // board back black overlay
    ctx.fillStyle = 'rgb(0, 0, 0)';
    ctx.fillRect(0, 0, board_x_size + 1, canvas.height);

    var gradient = ctx.createLinearGradient(0, 0, 260, 0);
    gradient.addColorStop(0, 'rgb(240, 238, 238)');     // Start color (0%)
    gradient.addColorStop(0.5, 'rgba(255, 255, 255, 0.8)');
    gradient.addColorStop(1, 'rgb(220, 216, 216)');
    ctx.fillStyle = gradient;
    // ctx.fillStyle = 'rgb(250, 251, 252)';
    ctx.fillRect(0, 60, board_x_size, canvas.height);

    var friends_y_spacing = 130;
    var friends_info_x_alignment = 20;
    
    for (let i = 0; i < friends.name.length; i++) {
        // console.log(i);
        
        // friends' bibletar background border box display
        ctx.fillStyle = 'rgb(100, 102, 103)';
        ctx.fillRect(10, (i*friends_y_spacing) + 95 + friends.scroll_y, 100, 90);
        
        var online_y_baseline = -20;
        if (friends.online[i] == "Online" || friends.online[i] == "online") {
            ctx.fillStyle = 'rgb(78, 244, 97)'
        } else {
            ctx.fillStyle = 'rgb(244, 68, 68)'
        }
        ctx.fillRect(120 + friends_info_x_alignment, (i*friends_y_spacing) + 115 + friends.scroll_y + online_y_baseline, 100, 25);
        
        // online or offline text display
        ctx.font = "18px Arial";
        ctx.fillStyle = 'rgb(0, 0, 0)';
        ctx.fillText(friends.online[i], 140 + friends_info_x_alignment, (i*friends_y_spacing) + 145 + friends.scroll_y + online_y_baseline - 10);

        // points text display
        ctx.font = "18px Arial";
        ctx.fillStyle = 'rgb(0, 0, 0)';
        ctx.fillText("Points: " + friends.points[i], 120 + friends_info_x_alignment, (i * friends_y_spacing) + 163 + friends.scroll_y + online_y_baseline);

        // friends countries display
        function loadCountryData() {
            img_countries = new Image();
            var friends_country_svg = "./images/country_" + friends.countries[i] + ".svg";
            img_countries.src = friends_country_svg;
           return img_countries;
        }
        if(img_countries_sources_friends[i] == null) {
            img_countries_sources_friends[i] = loadCountryData();
        }
        ctx.drawImage(img_countries_sources_friends[i], 120 + friends_info_x_alignment, (i*friends_y_spacing) + 155 + friends.scroll_y, 60, 30);
        // ctx.drawImage(img_countries, 130, 100, 100, 50);
        
        draw_players_bibletars(i, 0);
        
        // behind friend's name box, slightly transparent
        var move_names_up = -2;
        ctx.fillStyle = "rgba(12, 12, 12, 0.5)"; 
        ctx.fillRect(7, 72 + (i * friends_y_spacing) + friends.scroll_y + move_names_up, 230, 22);

        
        // black shadow add
        ctx.shadowColor = "black";
        ctx.shadowBlur = 1;
        ctx.shadowOffsetX = 2;
        ctx.shadowOffsetY = 2;

    
        // name of friends
        ctx.font = "18px Arial";
        ctx.fillStyle = 'rgb(247, 245, 245)';
        ctx.fillText(friends.name[i], 20, (i*friends_y_spacing) + 90 + friends.scroll_y + move_names_up);
    
        // black shadow remove
        ctx.shadowColor = "white";
        ctx.shadowBlur = 0;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;


    }
    
    // if the friends scroll up too high, it brings it back down
    for (let i = 0; i < 100; i++) {
        if (friends.scroll_y > 20) {
            friends.scroll_y += -1;
        } else {
            break;
        }
    }
    // if friends scroll down is too low, it brings it back up
    var leniency_y_size = 300;
    for(let i = 0; i < 100; i++) {
        if (friends.scroll_y - leniency_y_size < (-1 * (friends.name.length * friends_y_spacing))) {
            friends.scroll_y += 1;
        } else {
            break;
        }
    }


    /**Shows my friends, should be at the bottom
     * this helps to block display for friends holder when the scroll happens
    */
    var height_of_friends_bar_rect = 70;
    var width_of_friends_bar_rect = 260;
    var gradient = ctx.createLinearGradient(0, 0, 0, height_of_friends_bar_rect);
    gradient.addColorStop(0, 'rgb(120, 201, 241)');     // Start color (0%)
    gradient.addColorStop(0.5, 'rgb(111, 239, 239)');
    gradient.addColorStop(1, 'rgb(0, 211, 222)');
    ctx.fillStyle = gradient;
    // ctx.fillStyle = 'rgb(120, 201, 241)';
    ctx.fillRect(0, 0, width_of_friends_bar_rect, height_of_friends_bar_rect);


    // transparent black overlay
    ctx.fillStyle = 'rgba(1, 0, 0, 0.1)';
    ctx.fillRect(0, 0, width_of_friends_bar_rect, height_of_friends_bar_rect)

    // black shadow add
    ctx.shadowColor = "black";
    ctx.shadowBlur = 2;
    ctx.shadowOffsetX = 1;
    ctx.shadowOffsetY = 1;

    var x_friends = 68;
    var y_friends = 50;

    
    ctx.font = "50px Arial";
    var bolden_text = 6;
    for (let i = 0; i < bolden_text; i++) {
        ctx.fillStyle = 'rgb(0, 0, 0)';
        ctx.fillText("Friends", x_friends, y_friends);
    }
    ctx.strokeStyle = 'rgb(252, 249, 249)';
    ctx.strokeText("Friends", x_friends, y_friends);
    ctx.fillStyle = 'rgb(254, 251, 251)';
    ctx.fillText("Friends", x_friends, y_friends);

    // ctx.drawImage()
    
    
    // black shadow remove
    ctx.shadowColor = "white";
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;
    


    // black shadow add
    ctx.shadowColor = "black";
    ctx.shadowBlur = 4;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;

    var bolden_text = 1;
    for (let i = 0; i < bolden_text; i++) {
        ctx.drawImage(img_friends_star, 7, 7, 50, 50);
    }

    ctx.drawImage(img_friends_star, 7, 7, 50, 50);

    // black shadow remove
    ctx.shadowColor = "white";
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;
    

}

function myBibletar () {

    // WRITE Player's NAME

    // black shadow add
    ctx.shadowColor = "black";
    ctx.shadowBlur = 3;
    ctx.shadowOffsetX = 2;
    ctx.shadowOffsetY = 2;

    
    ctx.font = "30px Arial";
    ctx.strokeStyle = 'rgb(253, 250, 250)';
    ctx.strokeText(my_name, 1190, 680);
    ctx.fillStyle = 'rgb(250, 249, 249)';
    ctx.fillText(my_name, 1190, 680);
    
    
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
    /* not needed here, only needed in the one that draw all players bibletars for friends or for the game,
    but I'll probably forget so I will just leave it here */
    img_prevent_bug.src = "./images/hair_men" + 1 + ".svg";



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
        if (type_of_drawing == 3) {
            // console.log(specific_drawing);
        }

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

    var shift_bibletar_x_over = 170;
    var shift_bibletar_y_over = 250;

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

function onlineDisplay() {
    ctx.font = "30px Arial";
    ctx.fillStyle = 'rgb(4, 4, 4)';
    // ctx.fillText("Online: " + online, ((canvas.width)/2) - 60, 100);
    ctx.fillText("Online: " + online, 630, 50);
}

function myScoresDisplay () {
    // for home page 1
    var x_shift = -80;
    const display_x_pos = 820;
    const display_y_pos = 33;
    const display_vertical_space_between = 25;

    ctx.font = "20px Arial";
    ctx.fillStyle = 'rgb(6, 6, 6)';
    ctx.fillText("Points: " + my_points, display_x_pos, display_y_pos);

    ctx.fillStyle = 'rgb(6, 6, 6)';
    ctx.fillText("Highscore: " + my_highscores[level - 1], display_x_pos, display_y_pos + display_vertical_space_between);


    // black shadow add
    ctx.shadowColor = "white";
    ctx.shadowBlur = 20;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;

    const server_message_y_pos = 105;

    ctx.fillStyle = 'rgb(0, 0, 0)';
    ctx.fillText("Bible.io Server Status: ", 280, server_message_y_pos);

    var bolden_text = 5;
    for (let i = 0; i < bolden_text; i++) {
        if (online < 1) {
            const date = new Date();
            const seconds = date.getSeconds();
            var dots_animate = ["", ".", "..", "..."];
            x_shift = -178;
            ctx.fillStyle = 'rgb(174, 4, 4)';
            ctx.fillText("Checking server connection" + dots_animate[(seconds % dots_animate.length)] + "  validating host session", 490, server_message_y_pos);
        } else {
            x_shift = 27;
            // if online is greater than zero that means you are connected to the Bible.io server and are online
            ctx.fillStyle = 'rgb(15, 104, 5)';
            ctx.fillText("Online", 490, server_message_y_pos);
        }
    }

    // black shadow remove
    ctx.shadowColor = "white";
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;
}

function displayLevels() {
    // black shadow add
    ctx.shadowColor = "black";
    ctx.shadowBlur = 3;
    ctx.shadowOffsetX = 2;
    ctx.shadowOffsetY = 2;

    // background box for levels
    ctx.fillStyle = 'rgb(124, 116, 119)';
    ctx.fillRect(280, 575, 800, 60);

    // black shadow remove
    ctx.shadowColor = "white";
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;

    // levels display
    
    for (let i = 0; i < my_highscores.length; i++) {
        // black shadow add
        ctx.shadowColor = "black";
        ctx.shadowBlur = 3;
        ctx.shadowOffsetX = 2;
        ctx.shadowOffsetY = 2;


        ctx.font = "20px Arial";
        if ((i+1) == level) {
            ctx.fillStyle = 'rgb(22, 245, 14)';
        } else {
            ctx.fillStyle = 'rgb(254, 253, 253)';
        }
        const levels_x_pos = 300;
        const levels_y_pos = 585;
        const levels_width = 110;
        const levels_height = 40;
        const spacing_between_level_boxes = 150;
        if (mouseY > 574 && mouseY < 635) {
            if (mouseX > 275 && mouseX < 890) {
                if (mouseX > (levels_x_pos + (i * spacing_between_level_boxes)) && mouseX < (levels_x_pos + levels_width + (i*spacing_between_level_boxes))) {
                    // mouse is on level buttons then change color
                    if ((level - 1) == i) {
                        // if your mouse is hovering over a selected level button, the color will barely change
                        ctx.fillStyle = 'rgb(102, 255, 0)';
                    } else {
                        ctx.fillStyle = 'rgb(251, 255, 0)';
                    }
                }
            }
        }

        
        ctx.fillRect(levels_x_pos + (i * spacing_between_level_boxes), levels_y_pos, levels_width, levels_height);

        // black shadow remove
        ctx.shadowColor = "white";
        ctx.shadowBlur = 0;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;

        // Levels text display
        ctx.font = "20px Arial";
        ctx.fillStyle = 'rgb(6, 6, 6)';
        ctx.fillText("Level " + (i + 1), levels_x_pos + 20 + (i * spacing_between_level_boxes), levels_y_pos + 25);
    }

    // level type display
    function display_mode_type(x, y) {
        var mode_difficulty_text_display = ["Easy", "Medium", "Hard", "Extreme"];

        // black shadow add
        ctx.shadowColor = "black";
        ctx.shadowBlur = 2;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;

        if (level == 1) {
            ctx.fillStyle = 'rgba(18, 184, 6, 0.9)';
        } else if (level == 2) {
            ctx.fillStyle = 'rgba(250, 250, 0, 0.9)';
        } else if (level == 3) {
            ctx.fillStyle = 'rgba(223, 5, 5, 0.9)';
        } else if (level == 4) {
            ctx.fillStyle = 'rgba(0, 0, 0, 0.9)';
        }
        // ctx.fillStyle = 'rgba(177, 175, 175, 0.9)';
        ctx.fillRect(x - 30, y - 20, 150, 30);
        
        // black shadow remove
        ctx.shadowColor = "white";
        ctx.shadowBlur = 0;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;
        
        
        // black shadow add
        ctx.shadowColor = "black";
        ctx.shadowBlur = 2;
        ctx.shadowOffsetX = 1;
        ctx.shadowOffsetY = 1;
        
        var mode_shift_x = 1.5;
        if (level == 2 || level == 4) {
            mode_shift_x -= 11;
        }

        ctx.font = "17px Arial";
        /** Because I have the shadow effect working hear, by repeatedly drawing the text
         * over again, I can create a bolder blacker black shadow text cast behind it
         */
        var bolden_text = 5;
        for (let i = 0; i < bolden_text; i++) {
            ctx.fillStyle = 'rgb(0, 0, 0)';
            ctx.fillText(mode_difficulty_text_display[level - 1] + " mode", x + mode_shift_x, y);
        }
        ctx.fillStyle = 'rgb(255, 255, 255)';
        ctx.fillText(mode_difficulty_text_display[level - 1] + " mode", x + mode_shift_x, y);

        // black shadow remove
        ctx.shadowColor = "white";
        ctx.shadowBlur = 0;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;
    }

    display_mode_type(920, 610);
}

function challenge_selector_display () {

    const challenge_selector_y_pos = 425;
    const selector_cicle_size = 100;

    // yellow shadow add
    ctx.shadowColor = 'rgba(246, 255, 0, 0.9)';
    ctx.shadowBlur = 40;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;


    var bolden_text = 30;
    for (let i = 0; i < bolden_text; i++) {
        ctx.beginPath();
        // x, y, radius, start point circumference, end point circumference
        ctx.arc(challenge_selector_x_pos, challenge_selector_y_pos, selector_cicle_size, 0, 2 * Math.PI);
        ctx.fillStyle = 'rgba(242, 255, 2, 0.1)';
        ctx.lineWidth = 1;                     // Set outline thickness
        ctx.fill();  
    }

    // yellow shadow remove
    ctx.shadowColor = "white";
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;

    var speed_x = 10;

    if (type_of_challenge == 1) {
        if (challenge_selector_x_pos > 455) {
            challenge_selector_x_pos -= speed_x;
        }
    }
    if (type_of_challenge == 2){
        if (challenge_selector_x_pos < 970) {
            challenge_selector_x_pos += speed_x;
        }
    }
}

function otherTextDisplay() {
    var baseline_y = 310
    ctx.font = "20px Arial";
    ctx.fillStyle = 'rgb(6, 6, 6)';
    ctx.fillText("Go Global", 400, baseline_y);
    ctx.fillText("Verse Friends", 915, baseline_y);
}

function showBuildingFaithInSocietyInformation () {
    document.getElementById('building-faith-text').style.display = "block";
}

function hideBuildingFaithInSocietyInformation () {
    document.getElementById('building-faith-text').style.display = "none";
}

// starts as true, because it is once run at the start which sets it too false
var show_play_info = true;
const how_it_works_text = document.getElementById('play-info');
// run it once so that color comes into effect
show_or_hide_play_info();
function show_or_hide_play_info () {
    if (show_play_info == false) {
        show_play_info = true;
    } else {
        show_play_info = false;
    }
    
    if (show_play_info == true) {
        document.getElementById('play-info-box').style.display = "block";
    } else {
        document.getElementById('play-info-box').style.display = "none";
    }

    if (show_play_info == true) {
        how_it_works_text.textContent = "How it works";
        how_it_works_text.style.backgroundColor = 'rgb(225, 0, 0)'
    } else {
        how_it_works_text.textContent = "How it works";
        how_it_works_text.style.backgroundColor = 'rgb(0, 225, 23)'
    }

}

// starts as true, because it is once run at the start which sets it too false
var show_history_info = true;
const history_text = document.getElementById('history-info');
// run it once so that color comes into effect
show_or_hide_history();
function show_or_hide_history () {
    if (show_history_info == false) {
        show_history_info = true;
    } else {
        show_history_info = false;
    }
    
    if (show_history_info == true) {
        document.getElementById('history-info-box').style.display = "block";
    } else {
        document.getElementById('history-info-box').style.display = "none";
    }

    if (show_history_info == true) {
        history_text.textContent = "History";
        history_text.style.backgroundColor = 'rgb(225, 0, 0)'
    } else {
        history_text.textContent = "History";
        history_text.style.backgroundColor = 'rgb(140, 140, 140)'
    }
}

// starts as true, because it is once run at the start which sets it too false
var show_bible_day_contest_info = true;
const bible_day_text = document.getElementById('bible-day-contest-info');
// run it once so that color comes into effect
show_or_hide_worlds_bible_day_contest();
function show_or_hide_worlds_bible_day_contest () {
    if (show_bible_day_contest_info == false) {
        show_bible_day_contest_info = true;
    } else {
        show_bible_day_contest_info = false;
    }
    
    if (show_bible_day_contest_info == true) {
        document.getElementById('bible-day-contest-info-box').style.display = "block";
    } else {
        document.getElementById('bible-day-contest-info-box').style.display = "none";
    }

    if (show_bible_day_contest_info == true) {
        bible_day_text.textContent = "World's Bible Day Contest";
        bible_day_text.style.backgroundColor = 'rgb(225, 0, 0)'
    } else {
        bible_day_text.textContent = "World's Bible Day Contest";
        bible_day_text.style.backgroundColor = 'rgb(140, 140, 140)'
    }
}

function show_or_hide_html_elements (time_alloted_for_each_game) {
    if (home_page == 1) {
        document.getElementById('big-text').style.display = "block";
        document.getElementById('choice1').style.display = "flex";
        document.getElementById('choice2').style.display = "flex";
        document.getElementById('choice3').style.display = "flex";
        document.getElementById('building-faith').style.display = "block";
        document.getElementById('play-info').style.display = "block";
        document.getElementById('history-info').style.display = "block";
        document.getElementById('bible-day-contest-info').style.display = "block";
        document.getElementById('game-tv-display').style.display = "block";
        
        form.style.display = "none";
        question.style.display = "none";
        answer1.style.display = "none";
        answer2.style.display = "none";
        answer3.style.display = "none";
        answer4.style.display = "none";
        
        document.getElementById('questions-i-got-wrong').style.display = "none";
        document.getElementById('continue-button').style.display = "none";
        document.getElementById('message-on-results-page').style.display = "none";
        document.getElementById('sermon-on-the-mount').style.display = "none";
    } else if (home_page == 2) {
        document.getElementById('big-text').style.display = "none";
        document.getElementById('choice1').style.display = "none";
        document.getElementById('choice2').style.display = "none";
        document.getElementById('choice3').style.display = "none";
        document.getElementById('building-faith').style.display = "none";
        document.getElementById('play-info').style.display = "none";
        document.getElementById('history-info').style.display = "none";
        document.getElementById('bible-day-contest-info').style.display = "none";
        document.getElementById('game-tv-display').style.display = "none";
        
        form.style.display = "none";
        question.style.display = "none";
        answer1.style.display = "none";
        answer2.style.display = "none";
        answer3.style.display = "none";
        answer4.style.display = "none";
        
        document.getElementById('questions-i-got-wrong').style.display = "none";
        document.getElementById('continue-button').style.display = "none";
        document.getElementById('message-on-results-page').style.display = "none";
        document.getElementById('sermon-on-the-mount').style.display = "none";
        
    } else if (home_page == 3) {
        if (my_game.questions_wrong[0] >= 5 || game_finished == true || ((time_alloted_for_each_game - timer) > 60)) {
            // only if I haven't gotten more than 5 questions wrong then allow me to keep submitting answers
            form.style.display = "none";
            question.style.display = "none";
            answer1.style.display = "none";
            answer2.style.display = "none";
            answer3.style.display = "none";
            answer4.style.display = "none";
        } else {
            form.style.display = "block";
            const form_input = document.getElementById('my-answer');
            /** makes the form typable without the user having to click on it first */
            if (automatic_mobile_keyboard_pop_up == true) {
                document.getElementById('my-answer').focus();
                form_input.style.backgroundColor = 'rgb(255, 255, 255)';
            } else {
                document.getElementById('my-answer').blur();
                form_input.style.backgroundColor = 'rgb(255, 255, 255)';
            }
            question.style.display = "block";
            answer1.style.display = "block";
            answer2.style.display = "block";
            answer3.style.display = "block";
            answer4.style.display = "block";
        }
        
        document.getElementById('big-text').style.display = "none";
        document.getElementById('play-info').style.display = "none";
        document.getElementById('history-info').style.display = "none";
        document.getElementById('bible-day-contest-info').style.display = "none";
        document.getElementById('game-tv-display').style.display = "none";
        
        document.getElementById('questions-i-got-wrong').style.display = "none";
        document.getElementById('continue-button').style.display = "none";
        document.getElementById('building-faith').style.display = "none";
        document.getElementById('message-on-results-page').style.display = "none";
        document.getElementById('sermon-on-the-mount').style.display = "none";
    } else if (home_page == 4) {
        document.getElementById('big-text').style.display = "none";
        document.getElementById('play-info').style.display = "none";
        document.getElementById('history-info').style.display = "none";
        document.getElementById('bible-day-contest-info').style.display = "none";
        document.getElementById('game-tv-display').style.display = "none";
        
        form.style.display = "none";
        question.style.display = "none";
        answer1.style.display = "none";
        answer2.style.display = "none";
        answer3.style.display = "none";
        answer4.style.display = "none";
        
        document.getElementById('questions-i-got-wrong').style.display = "block";
        document.getElementById('continue-button').style.display = "block";
        document.getElementById('building-faith').style.display = "none";
        document.getElementById('message-on-results-page').style.display = "block";
        document.getElementById('sermon-on-the-mount').style.display = "block";
    }
}

var day_time = true;
var global_date_display;
function extra_info_and_images () {
    flag_size_x = 250;
    ctx.drawImage(img_racing_flags, 600, 250, flag_size_x, (flag_size_x)/1.8);
    
    const date = new Date();
    const month = date.getMonth();
    /** Returns an integer, between 0 and 11, representing the month for the given date according to local time: 0 
     * for January, 1 for February, and so on */
    const day_of_month = date.getDate();
    /** Returns an integer, between 0 and 6, representing the day of the week for the given date according 
     * to local time: 0 for Sunday, 1 for Monday, 2 for Tuesday, and so on */
    const day_week = date.getDay();
    const year = date.getFullYear();
    const hours = date.getHours();
    const minutes = date.getMinutes();
    const seconds = date.getSeconds();

    var month_in_text = "January";
    var day_of_the_week = "Sunday";
    var real_hours = hours;
    var extra_zero = "";
    var time_of_day = "AM";

    if (day_week == 0) {
        day_of_the_week = "Sunday";
    }
    if (day_week == 1) {
        day_of_the_week = "Monday";
    }
    if (day_week == 2) {
        day_of_the_week = "Tuesday";
    }
    if (day_week == 3) {
        day_of_the_week = "Wednesday";
    }
    if (day_week == 4) {
        day_of_the_week = "Thursday";
    }
    if (day_week == 5) {
        day_of_the_week = "Friday";
    }
    if (day_week == 6) {
        day_of_the_week = "Saturday";
    }


    if (month == 0) {
        month_in_text = "January";
    }
    if (month == 1) {
        month_in_text = "February";
    }
    if (month == 2) {
        month_in_text = "March";
    }
    if (month == 3) {
        month_in_text = "April";
    }
    if (month == 4) {
        month_in_text = "May";
    }
    if (month == 5) {
        month_in_text = "June";
    }
    if (month == 6) {
        month_in_text = "July";
    }
    if (month == 7) {
        month_in_text = "August";
    }
    if (month == 8) {
        month_in_text = "September";
    }
    if (month == 9) {
        month_in_text = "October";
    }
    if (month == 10) {
        month_in_text = "November";
    }
    if (month == 11) {
        month_in_text = "December";
    }

    if (hours == 0) {
        // that's 12 AM the start of a new day
        real_hours = 12;
    } else {
        if (hours > 12) {
            // console.log(hours)
            real_hours -= 12;
        }
    }

    if (minutes < 10) {
        extra_zero = "0"
    }

    if (hours > 11) {
        time_of_day = "PM";
    } else {
        time_of_day = "AM";
    }

    function determine_whether_dark_outside_or_not_dark () {
        /* this only runs when home_page is 1, and it is used to determine whether the gradient colors
        for in the inner game to should be daylight or night light, don't want that changing mid game, that
        would look really weird
        */
        if (hours > 11) {
            // PM
            if (hours >= 21) {
                // at 9 PM or after, it is dark (night time)
                day_time = false;
            } else {
                day_time = true;
            }
        } else {
            // AM
            if (hours < 8) {
                // before 8 AM, it is still dark (night time)
                day_time = false;
            } else {
                day_time = true;
            }
        }
        // console.log(hours);

    }

    determine_whether_dark_outside_or_not_dark();

    function getDateDisplay() {
        var display_date = (day_of_the_week + ", " + month_in_text + " " +  day_of_month + ", " + year + " | " + real_hours + ":" + extra_zero + minutes + " " + time_of_day)
        return display_date;
    }

    var date_display = getDateDisplay();
    global_date_display = date_display;

    ctx.fillStyle = 'rgba(249, 248, 248, 0.8)';
    ctx.fillRect(350, 655, 750, 30);

    ctx.font = "18px Arial";
    ctx.fillStyle = "rgb(0,0,0)";
    // displays date as text
    ctx.fillText(date_display, 380, 675);

    ctx.fillStyle = "rgb(0,0,0)";
    ctx.fillText("Jesus Loves You", 740, 675);


}

function draw_Background () {
    /** Logic used to change backgrounds for different home pages within the play section of Bible.io */
    if (home_page == 1) {
        var gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
        // gradient.addColorStop(0, 'rgb(255, 255, 255)');     // Start color (0%)
        // gradient.addColorStop(0.5, 'rgb(31, 223, 223)');
        // gradient.addColorStop(1, 'rgb(45, 134, 250)');    // End color (100%)
        // gradient.addColorStop(0, 'rgb(219, 237, 249)');     // Start color (0%)
        // gradient.addColorStop(0.5, 'rgb(31, 223, 223)');
        // gradient.addColorStop(1, 'rgb(45, 134, 250)');    // End color (100%)
        
        gradient.addColorStop(0, 'rgb(255, 255, 255)');
        gradient.addColorStop(1, 'rgb(0, 191, 249)')
        
        
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // var gradient2 = ctx.createLinearGradient(0, 0, 0, canvas.height);
        // gradient2.addColorStop(0, 'rgba(255, 255, 255, 0.1)'); 
        // gradient2.addColorStop(0.5, 'rgba(255, 255, 255, 0.4)');
        // gradient2.addColorStop(1, 'rgba(255, 255, 255, 0.1)');
        // ctx.fillStyle = gradient2;
        // ctx.fillRect(0, 0, canvas.width, canvas.height);

    } else if (home_page == 2) {
        ctx.fillStyle = 'rgb(144, 175, 184)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
    } else if (home_page == 3) {
        ctx.fillStyle = 'rgb(129, 130, 132)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
    } else if (home_page == 4) {
        var gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
        gradient.addColorStop(0, 'rgb(138, 139, 139)');     // Start color (0%)
        gradient.addColorStop(0.5, 'rgb(163, 163, 163)');
        gradient.addColorStop(1, 'rgb(223, 226, 228)');    // End color (100%)
        ctx.fillStyle = gradient;
        // ctx.fillStyle = 'rgb(72, 99, 108)';
        ctx.fillRect(0, 0, canvas.width, canvas.height)
    }

}

var loader_parts = [];
function connectPlayers () {
    /** This will contain all the logic that is used to display images and whatever for connect players, whether
     * through world challenge or friend challenge
     * 
     * Also some important notes, when I am eventually able to connect with a player online, I will draw his or her
     * bibletar on the left hand side on the screen in top to down format, so boxes lined up vertically on the left
     * side of the screen, and my bibletar will be on the bottom right side of the screen.
     */

    // draw world background
    
    var gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
    gradient.addColorStop(0, 'rgb(6, 66, 86)');     // Start color (0%)
    gradient.addColorStop(0.5, 'rgb(6, 117, 148)');
    gradient.addColorStop(1, 'rgb(11, 46, 76)');    // End color (100%)
    ctx.fillStyle = gradient;
    // ctx.fillStyle = 'rgb(144, 175, 184)';
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    function write_Out_Text_And_Boxes() {
        function searching_for_players_display() {
            var baseline_y = 570;
            var baseline_x = 520;
    
            
            var connection_color = ['rgba(4, 255, 0, 0.7)', 'rgba(255, 0, 0, 0.7)']
            
            ctx.fillStyle = connection_color[timer % connection_color.length];
            ctx.fillRect(baseline_x, baseline_y, 400, 50);
            
            // black shadow add
            ctx.shadowColor = 'rgb(8, 8, 8)';
            ctx.shadowBlur = 10;
            ctx.shadowOffsetX = 1;
            ctx.shadowOffsetY = 1;
            
            var connection_message = ["Searching for players", "Searching for players.", "Searching for players..", "Searching for players..."]
            ctx.font = "30px Arial";
            ctx.fillStyle = 'rgb(255, 255, 255)';
            ctx.fillText(connection_message[timer % connection_message.length], baseline_x + 46, baseline_y + 33);
            
            // black shadow remove
            ctx.shadowColor = "white";
            ctx.shadowBlur = 0;
            ctx.shadowOffsetX = 0;
            ctx.shadowOffsetY = 0;
        }

        function people_online_display() {
    
            const online_display_x_pos = 80;
            const online_display_y_pos = 553;
            const online_rect_width = 260;
            const online_rect_height = 25;
    
            // ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
            // ctx.fillRect(online_display_x_pos - 2, online_display_y_pos - 2, online_rect_width + 4, online_rect_height + 4);
            // ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
            // ctx.fillRect(online_display_x_pos, online_display_y_pos, online_rect_width, online_rect_height);
    
            ctx.font = "18px Arial";
            ctx.fillStyle = 'rgb(0, 0, 0)';
            ctx.fillText("Online: " + online, online_display_x_pos + 10, online_display_y_pos + 17);
        }

        function header_competition_display () {
            const date = new Date();
            const month = date.getMonth();
            const day_of_month = date.getDate();

            const height_of_competition_rect_back_layer = 60;
            var gradient = ctx.createLinearGradient(0, 0, 0 , height_of_competition_rect_back_layer);
            gradient.addColorStop(0, 'rgba(0, 0, 0, 0.8)');     // Start color (0%)
            // gradient.addColorStop(0.2, 'rgba(255, 255, 255, 0.9');
            gradient.addColorStop(1, 'rgba(10, 122, 144, 0.2)');    // End color (100%)
            ctx.fillStyle = gradient;
            ctx.fillRect(0, 0, canvas.width, height_of_competition_rect_back_layer);

            // black shadow add
            ctx.shadowColor = 'rgb(8, 8, 8)';
            ctx.shadowBlur = 5;
            ctx.shadowOffsetX = 0;
            ctx.shadowOffsetY = 0;
            var bolden_text = 5;
            for (let i = 0; i < bolden_text; i++) {
                const shadow_color = 'rgb(255, 255, 255)';
                ctx.font = "45px Arial";
                ctx.fillStyle = shadow_color;
                ctx.strokeStyle = shadow_color;
                ctx.fillText("The Worldwide Bible Race", 105, 45);

                ctx.font = "22px Arial";
                ctx.fillText(global_date_display, 1100, 25);

                ctx.drawImage(img_country, 10, 10, 80, 40);
            }

            if (month == 11 && day_of_month >= 23) {
                ctx.font = "40px Arial";
                ctx.fillText("Merry Christmas", 1150, 63);
            }
            if (month == 6) {
                ctx.font = "40px Arial";
                ctx.fillText("World's Bible Month", 1130, 63);
            }

            // black shadow remove
            ctx.shadowColor = "white";
            ctx.shadowBlur = 0;
            ctx.shadowOffsetX = 0;
            ctx.shadowOffsetY = 0;
        }

        function search_loading_base_line (max_load_parts_allowed) {
            
            const loader_parts_width = 18;
            const loader_parts_height = (loader_parts_width/2.4);
            const Loader_parts_y_pos = 622;
            const loader_parts_speed = 3;
            const space_loading_parts_apart = (loader_parts_width * 1.5);
            
            
            ctx.fillStyle = 'rgba(124, 124, 124, 0.7)';
            ctx.fillRect(0, Loader_parts_y_pos - 2, canvas.width, loader_parts_height + 4);


            if (loader_parts.length < max_load_parts_allowed) {
                for (let i = 0; i < max_load_parts_allowed; i++) {
                    loader_parts.push(loader_parts.length * (space_loading_parts_apart));
                }
            }
            for (let i = 0; i < max_load_parts_allowed; i++) {
                const loading_parts_colors = ['rgba(255, 255, 255, 0.7)', 'rgba(251, 3, 3, 0.7)']
                ctx.fillStyle = loading_parts_colors[i % loading_parts_colors.length];
                ctx.fillRect(loader_parts[i], Loader_parts_y_pos, loader_parts_width, loader_parts_height);

                loader_parts[i] -= loader_parts_speed;

                // past the end of the screen
                var farthest_loading_part = 0;
                if (loader_parts[i] <= (0 - loader_parts_width)) {
                    // push it to the end of loading part that is farthest to the right
                    for (let j = 0; j < max_load_parts_allowed; j++) {
                        if (loader_parts[j] > farthest_loading_part) {
                            farthest_loading_part = loader_parts[j];
                        }
                    }
                    // update the loading part
                    loader_parts[i] = farthest_loading_part + (space_loading_parts_apart);

                }
            }

        }

        function show_amount_of_people_in_room () {
            var amount_of_players_to_show;
            // this is what it should always be set to
            if (my_game.num_of_people_in_room <= 1 || my_game.num_of_people_in_room == undefined) {
                amount_of_players_to_show = 1;
            } else {
                amount_of_players_to_show = my_game.num_of_people_in_room;
            }
            // this is for testing purposes just to text for bugs, it should be commented out
            // amount_of_players_to_show = 4;
            const amount_display_x_pos = 95;
            const amount_display_y_pos = 110; 
            const amount_display_height_pos = 50;

            var gradient = ctx.createLinearGradient(0, amount_display_y_pos, 0, amount_display_y_pos + amount_display_height_pos);
            const amount_color_display = [`rgba(148, 0, 0, 0.7)`, `rgba(255, 234, 0, 0.7)`, `rgba(111, 255, 0, 0.7)`, `rgba(6, 193, 0, 0.7)`];
            const amount_color_display2 = [`rgba(66, 0, 0, 0.7)`, `rgba(98, 90, 0, 0.7)`, `rgba(38, 89, 0, 0.7)`, `rgba(3, 87, 0, 0.7)`];
            const amount_message_display = ['1 player', '2 players', '3 players', '4 players'];
            
            // ctx.fillStyle = amount_color_display[my_game.num_of_people_in_room - 1];
            gradient.addColorStop(0, amount_color_display[amount_of_players_to_show - 1]);     // Start color (0%)
            gradient.addColorStop(1, amount_color_display2[amount_of_players_to_show - 1]);    // End color (100%)
            ctx.fillStyle = gradient;
            ctx.fillRect(amount_display_x_pos - 15, amount_display_y_pos, 240, amount_display_height_pos);

            ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
            ctx.fillRect(80, 160, 300, 420);

            ctx.font = "15px Arial";
            ctx.fillStyle = 'rgb(0, 0, 0)';
            ctx.fillText("Contestants will pop up here...", 90, 550);

            ctx.font = "25px Arial";
            ctx.fillStyle = 'rgb(255, 255, 255)';
            // black shadow add
            ctx.shadowColor = "black";
            ctx.shadowBlur = 3;
            ctx.shadowOffsetX = 0;
            ctx.shadowOffsetY = 0;

            var bolden_text = 3;
            for (let j = 0; j < bolden_text; j++) {
                ctx.fillText("In room: " + amount_message_display[my_game.num_of_people_in_room - 1], amount_display_x_pos, amount_display_y_pos + 30);
            }

            // black shadow remove
            ctx.shadowColor = "white";
            ctx.shadowBlur = 0;
            ctx.shadowOffsetX = 0;
            ctx.shadowOffsetY = 0;
        
            var y_bibletars_spacing = 110
            var y_baseline = 60;
            var x_baseline = 220;
            for (let i = 1; i < amount_of_players_to_show; i++) {
                // black shadow remove
                ctx.shadowColor = "white";
                ctx.shadowBlur = 0;
                ctx.shadowOffsetX = 0;
                ctx.shadowOffsetY = 0;

                ctx.font = "20px Arial";
                ctx.fillStyle = 'rgb(255, 255, 255)';

                // set player's name
                var players_name = my_name;
                players_name = my_game.everyones_names[i];

                // black shadow add
                ctx.shadowColor = "black";
                ctx.shadowBlur = 7;
                ctx.shadowOffsetX = 0;
                ctx.shadowOffsetY = 0;

                var bolden_text = 4;
                for (let j = 0; j < bolden_text; j++) {
                    ctx.fillText(players_name, x_baseline + 5, y_baseline + 20 + (i * y_bibletars_spacing));
                }

                // black shadow remove
                ctx.shadowColor = "white";
                ctx.shadowBlur = 0;
                ctx.shadowOffsetX = 0;
                ctx.shadowOffsetY = 0;

                function loadCountryData() {
                    img_countries = new Image();
                    var players_country_svg = "./images/country_" + my_game.countries[i] + ".svg";
                    img_countries.src = players_country_svg;
                    return img_countries;
                }
                if(img_countries_sources_game[i] == null) {
                    img_countries_sources_game[i] = loadCountryData();
                }

                // black shadow add
                ctx.shadowColor = "black";
                ctx.shadowBlur = 6;
                ctx.shadowOffsetX = 0;
                ctx.shadowOffsetY = 0;

                // draws countries
                var bolden_text = 2;
                for (let j = 0; j < bolden_text; j++) {
                    ctx.drawImage(img_countries_sources_game[i], x_baseline + 5, y_baseline + 60 + (i * y_bibletars_spacing) + 5, 60, 30);
                }

                // black shadow remove
                ctx.shadowColor = "white";
                ctx.shadowBlur = 0;
                ctx.shadowOffsetX = 0;
                ctx.shadowOffsetY = 0;
                draw_players_bibletars(i, 0);
            }
        
        }
        
        search_loading_base_line(100);
        searching_for_players_display();
        header_competition_display();
        show_amount_of_people_in_room();
        people_online_display();
    }

    const end_of_world_right_side = 3300;
    const end_of_world_left_side = -300;
    const end_of_world_bottom_side = 2300;
    const end_of_world_top_side = 0;
    const max_world_size = 5000;
    if (world_size_x < max_world_size) {
        // increase the size of the world until it's big enough
        world_size_x += world_size_increase_speed;
        world_size_y += (world_size_increase_speed/1.67);
        
        world_x_pos += (world_size_increase_speed/2);
        world_y_pos += (world_size_increase_speed/5);
    } else {
        // start searching around the world
        world_x_pos += world_speed_x;
        world_y_pos += world_speed_y;
        // for x coorindates
        if (world_x_pos > (end_of_world_right_side) && world_speed_x > 0) {
                get_random_speed_and_prevent_no_speed();
                world_speed_x *= -1;
                world_x_pos += world_speed_x;
                // console.log("end of world")
            }
            if (world_x_pos < (end_of_world_left_side) && world_speed_x < 0) {
                get_random_speed_and_prevent_no_speed();
                world_speed_x *= -1;
                world_x_pos += world_speed_x;
        }
        // for y coordinates
        if (world_y_pos > (end_of_world_bottom_side) && world_speed_y > 0) {
                get_random_speed_and_prevent_no_speed();
                world_speed_y *= -1;
                world_y_pos += world_speed_y;
                // console.log("end of world")
            }
            if (world_y_pos < (end_of_world_top_side) && world_speed_y < 0) {
                get_random_speed_and_prevent_no_speed();
                world_speed_y *= -1;
                world_y_pos += world_speed_y;
        }
    }
    function draw_World_Map () {
     // black shadow add
    ctx.shadowColor = 'rgba(8, 8, 8, 0.1)';
    ctx.shadowBlur = 200;
    ctx.shadowOffsetX = 1;
    ctx.shadowOffsetY = 1;

    var bolden_text = 15;
    for (let i = 0; i < bolden_text; i++) {
        ctx.drawImage(img_world_map, (world_x_pos * -1), (world_y_pos *-1 ), world_size_x, world_size_y);
    }

    // black shadow remove
    ctx.shadowColor = "white";
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;
    }
    draw_World_Map();
    if (i_am_a_developer == true) {
        /* sometimes, the speed at which the computer runs my code is faster and sometimes it's slower, this loading box
        helps me know when that's happening */
        loadingBox();
    }
    write_Out_Text_And_Boxes();
    
    
}
// controls the speed at which the size of the world increases by
// original speed was 5
const world_size_increase_speed = 5;
var world_speed_x;
var world_speed_y;
const smaller_world = 1;
var world_size_x = (1000/smaller_world);
var world_size_y = (600/smaller_world);
var world_x_pos;
var world_y_pos;
function random_speed_based_of_initial_seed () {
    /*  controls the initial seed for speeds at which the world move left, up, right, and down during searching for players
    */
    // fastest the speed can ever go, ORIGINAL max speed was 5
    /** Alright so the way Math.random() works is by default it is range 0 to whatever you multiply it to, in our
     * case it is w_max_speed, let's say that w_max_speed equals 8, so it is range 0 to 8, then w_min_speed is w_max_speed
     * negated divided by 2 so it will be -4, so range 0 to 8 minus 4 is range -4 to positive 4
     */
    var w_max_speed = 6;
    var w_min_speed = ((w_max_speed * -1)/2);
    world_speed_x = ((Math.random() * w_max_speed) + w_min_speed);
    world_speed_y = ((Math.random() * w_max_speed) + w_min_speed);
}
function get_random_speed_and_prevent_no_speed () {
    const speed_too_slow = 0.5;
    random_speed_based_of_initial_seed();
    while (world_speed_x <= speed_too_slow && world_speed_x >= (speed_too_slow * -1) || world_speed_y <= speed_too_slow && world_speed_y >= (speed_too_slow * -1)) {
        /* the speeds should never equal 0 if it does, we need to generate a different speed as well as if the speeds are too slow */
        random_speed_based_of_initial_seed();
    }
}
function reset_size_of_world_coordinates() {
    // reset the size of the world
    world_size_x = (1000/smaller_world);
    world_size_y = (600/smaller_world);
    world_x_pos = -218;
    world_y_pos = 0;
    get_random_speed_and_prevent_no_speed();
}

async function makeA_Patch_Request_check_whether_to_clean_room() {
    /** Figures out whether I need to tell the server to clean up the room when the game has finished,
     * it was ORIGINALLY A GET REQUEST, but because that takes up too much overhead and bandwidth and
     * since I'm barely even using the data, I'm just going to go with PATCH
     */
  
  const url = server_source;

  /* for every patch request that is not "get_online" or "get_hall_of_fame" in req_data, for them
 to work properly, it needs my room and spot, and has to have a length that's longer than 4, for
 my_room and my_spot have the right value in the server */
  const req_data = ["players_room", my_game.my_room, "players_spot", my_game.my_spot, "Nan", "Nan"];

  try {
    const response = await fetch(url, {
      method: 'PATCH', // Specify the HTTP method
      headers: {
          'Content-Type': 'application/json' // Inform the server about the data format
      },
      body: JSON.stringify(req_data) // Convert the JavaScript object into a JSON string
    });
    
    
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    const data = await response.json();
    
    // can leave this, after all, I want the amount of people online to always be accurate
    online = data.online;

    var my_room = (my_game.my_room - 1);

    for (let i = 0; i < my_game.everyones_names.length; i++) {
        /* if the first person in that room equals any of the names in my game room, that means
        the room needs to cleaned */
        if (data.names[0] == my_game.everyones_names[i])  {
            makePost_or_Patch_Request_issue_clean();
            break;
        }
    }
    
  } catch (error) {
    console.error('Error making GET request:', error);
  }


}


async function makePost_or_Patch_Request_issue_clean() {
  /** issue clean to Bible.io server if necessary, resets points, bibletars, and other data to 0 or default
   * values
   */
  
  /** MORE IMPORTANT NOTES:
   * Don't ever place this in requestanimationframe loop, this will overwhelm the server, you can call this,
   * max every 3 seconds
  */
 const url = server_source;
  
  
  /* element 1 tells the server which part of the object to change, element 2 tells the server what to change it to,
  you can have as many elements as you want that are necessary, but remember if you are not changing the amount
  of people online or requesting to clean up the room, player's room must come first, then player's spot, 
  and then all other additional information, */
  const req_data = ["players_room", my_game.my_room, "players_spot", my_game.my_spot, "clean_room", "nan"];
  
  try {
    const response = await fetch(url, {
      method: 'PATCH', // Specify the HTTP method
      headers: {
        'Content-Type': 'application/json' // Inform the server about the data format
      },
      body: JSON.stringify(req_data) // Convert the JavaScript object into a JSON string
    });
    
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }
    
    const data = await response.json(); // Parse the JSON response from the server
    console.log(data);
    


  } catch (error) {
    console.error('Error making PATCH request:', error.message);
  }
}

async function makePost_or_Patch_Request_in_game_data_edits() {
  /** edits data for everyone's points, during game, well specifically mine, everyone will do this on their side
   */
  
  /** MORE IMPORTANT NOTES:
   * Don't ever place this in requestanimationframe loop, this will overwhelm the server, you can call this,
   * max every 3 seconds
  */
 const url = server_source;
  
  
  /* element 1 tells the server which part of the object to change, element 2 tells the server what to change it to,
  you can have as many elements as you want that are necessary, but remember if you are not changing the amount
  of people online or requesting to clean up the room, player's room must come first, then player's spot, 
  and then all other additional information, */
  const req_data = ["players_room", my_game.my_room, "players_spot", my_game.my_spot, "points", my_game.everyones_points[0], "questions_wrong", my_game.questions_wrong[0]];
  
  try {
    const response = await fetch(url, {
      method: 'PATCH', // Specify the HTTP method
      headers: {
        'Content-Type': 'application/json' // Inform the server about the data format
      },
      body: JSON.stringify(req_data) // Convert the JavaScript object into a JSON string
    });
    
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }
    
    const data = await response.json(); // Parse the JSON response from the server
    console.log(data);

    online = data.online;

    var my_room = (my_game.my_room - 1);
    var my_spot = (my_game.my_spot - 1);
    // set counter to 1 so it's not changing my score
    var counter = 1;
    for (let i = 0; i < 4; i++) {
        if (i != my_spot) {
            /* copy everyone's points and amount of questions wrong except my score and my # questions wrong 
            into our game object           
            */
           my_game.everyones_points[counter] = data.points[i];
           my_game.questions_wrong[counter] = data.questions_wrong[i];
            counter += 1;
        }
    }
    


  } catch (error) {
    console.error('Error making PATCH request:', error.message);
  }
}


async function makeA_Patch_Request_to_see_waiting_room_data_frequently() {
    /* frequently called about every single second, to check what data on the server for my room 
    and enter in details onto our game object, was ORIGINALLY A GET REQUEST, but the GET
    Requests consume to much overhead and bandwidth, and I barely even use the data sent
    over the internet in the GET Request */

  const url = server_source;

/* for every patch request that is not "get_online" or "get_hall_of_fame" in req_data, for them
 to work properly, it needs my room and spot, and has to have a length that's longer than 4, for
 my_room and my_spot have the right value in the server */
  const req_data = ["players_room", my_game.my_room, "players_spot", my_game.my_spot, "Nan", "Nan"];
  try {
    const response = await fetch(url, {
      method: 'PATCH', // Specify the HTTP method
      headers: {
          'Content-Type': 'application/json' // Inform the server about the data format
      },
      body: JSON.stringify(req_data) // Convert the JavaScript object into a JSON string
    });
    
    
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    const data = await response.json();
    
    // can leave this, after all, I want the amount of people online to always be accurate
    online = data.online;
    
    var my_room = (my_game.my_room - 1);
    var my_spot = (my_game.my_spot - 1);
    my_game.num_of_people_in_room = data.amount_of_people_in_room;
    my_game.room_closed = data.closed_rooms;
    
    // the new_game_wait_time could change if more people are online all of sudden, so I need to have this here
    my_game.new_game_wait_time = data.new_game_wait_time;
    
    // sets my counter to 1 that way I don't overwrite my own data, because my data is always written in index 0
    var counter = 1;
    const standard_bibletar_length = 11;
    if (my_game.num_of_people_in_room > 1) {
        /* only do this if there's more than one person in my room, otherwise robot information will
        get over written */
        /* This pulls in everyone's data from the server and writes it into our room */
        for (let i = 0; i < 4; i++) {
            if (i != my_spot) {
                // fill in everyone's data into our game object
                my_game.questions_wrong[counter] = data.questions_wrong[i];
                my_game.everyones_points[counter] = data.points[i];
                my_game.everyones_names[counter] = data.names[i];
                my_game.countries[counter] = data.countries[i];
                for (let j = 0; j < standard_bibletar_length; j++) {
                    my_game.bibletar[counter][j] = data.bibletars[i][j];
                }
                counter += 1;
            }
        }
    }

    
  } catch (error) {
    console.error('Error making GET request:', error);
  }


}

async function makePost_or_Patch_Request_set_room_to_closed() {
  /** sets room to closed upon a real game starting
   */
  
  /** MORE IMPORTANT NOTES:
   * Don't ever place this in requestanimationframe loop, this will overwhelm the server, you can call this,
   * max every 3 seconds
  */
 const url = server_source;
  
  
  /* element 1 tells the server which part of the object to change, element 2 tells the server what to change it to,
  you can have as many elements as you want that are necessary, but remember if you are not changing the amount
  of people online or requesting to clean up the room, player's room must come first, then player's spot, 
  and then all other additional information, */
  const req_data = ["players_room", my_game.my_room, "players_spot", my_game.my_spot, "closed_rooms", 1];
  
  try {
    const response = await fetch(url, {
      method: 'PATCH', // Specify the HTTP method
      headers: {
        'Content-Type': 'application/json' // Inform the server about the data format
      },
      body: JSON.stringify(req_data) // Convert the JavaScript object into a JSON string
    });
    
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }
    
    const data = await response.json(); // Parse the JSON response from the server
    console.log(data);
    


  } catch (error) {
    console.error('Error making PATCH request:', error.message);
  }
}




function start_timer() {
    const time_alloted_for_each_game = 60;

    const date = new Date();
    const hours = date.getHours();
    const minutes = date.getMinutes();
    const seconds = date.getSeconds();
    // console.log(seconds);
    if (seconds != different_second) {
        //  all this stuff is called every 1 second
        different_second = seconds;
        timer += 1;
        
        /** Only called once every second, so when the timer increments by 1 */
        if (timer % 4 == 0) {
            // every four seconds move the searching world in a new random direction
            if (home_page == 2) {
                get_random_speed_and_prevent_no_speed();
            }
        }

        if (home_page == 3) {
            if (my_game.num_of_people_in_room <= 1) {
                robotPlayers(60);
            }
        }

        if (home_page == 2) {
            // searching beeping sound
            if (timer % 1 == 0) {
                // plays every 2 seconds
                sound_search_mode.play();
            }
        }

        if (game_is_prepared == false) {
            /* no requests should be sent to the server yet, data may be corrupted and incorrect */
            return;
        }
        // IMPORTANT NOTE: only server requests should be under this if statement with the return

        if (timer % 1 == 0) {
            /* it was originally every three seconds, but now I changed it to every second because
            I want the display in the room to be as accurate every second as possible, every
            3 seconds kind of ruins that accuracy, yes I know that I'm consuming more server
            energy, but it's going to be smoother and look nicer, and I'm willing to user more
            server energy for that */
            if ((time_alloted_for_each_game - timer) >= -3) {
                if (home_page == 3) {
                    if (my_game.num_of_people_in_room > 1) {
                        /* only if there's more than one person online in my room, should I actually verse 
                        real people, push my data and get there's, otherwise I'll be versing robots and
                         this function will always reset the robot's scores and consume unnecessary
                         server energy */
                        makePost_or_Patch_Request_in_game_data_edits();
                    }
                }
            }
        }
        if (timer % 1 == 0) {
            /* make a PATCH request every second in the waiting room to check whether the room is closed and check 
            how many people are in your room and set other game start up data accordingly into our game object */
            if (home_page == 2) {
                makeA_Patch_Request_to_see_waiting_room_data_frequently();
                // I delete it everyone second to ensure that the countries and bibletars display are always accurate
                delete_countries_and_bibletars();
            }
        }

        if (timer % 1 == 0) {
            if ((time_alloted_for_each_game - timer) > 60) {
                // 63 seconds, remember, there is a 3 second delay before game actually starts
                if (home_page == 3) {
                    /* Sometimes people join last minute and I don't have enough time to receive their
                    data such as bibletars, names, and countries, that's why I have to receive their
                    data again around the very start of the game */
                    makeA_Patch_Request_to_see_waiting_room_data_frequently();
                    // ensures data is accurate for last minute joins
                    delete_countries_and_bibletars();
                }
            }
        }
        
        if ((time_alloted_for_each_game - timer) < -4) {
            if (home_page == 3) {
                // must happen after all makePost_or_Patch_Request_in_game_data_edits function calls have been done
                makeA_Patch_Request_check_whether_to_clean_room();
            }
        }
        // END OF STUFF HAPPENING EACH SECOND, WARNING!!!!
    }

    if (home_page == 2) {
        /* the game can only start once the game is prepared */
        if (timer >= my_game.new_game_wait_time || my_game.room_closed == 1 && game_is_prepared == true) {
            choose_Random_Question();
            startGame();
            timer = -3;
            // set your room to closed
            makePost_or_Patch_Request_set_room_to_closed();
        }
    }
}

function robotPlayers(time_alloted_for_each_game) {
    var game_time = (time_alloted_for_each_game - timer)
    if (game_time > 60) {
        // must wait until timer is equal to 60 seconds before robots start
        return;
    }
    if (game_time > 0) {
        for (let i = 1; i < my_game.everyones_points.length; i++) {
            my_game.everyones_points[i] += robot_modes[i-1];
            // console.log("Robot Player" + i + "'s Points: " + my_game.everyones_points[i])
        }
    } else {

    }
}

function display_other_game_information () {
    var y_space_over = 70;
    // black shadow add
    ctx.shadowColor = "black";
    ctx.shadowBlur = 3;
    ctx.shadowOffsetX = 2;
    ctx.shadowOffsetY = 2;

    ctx.font = "30px Arial";
    ctx.fillStyle = 'rgb(255, 255, 255)';
    ctx.fillText("My Stats ", 1225, 110 + y_space_over);
    ctx.font = "20px Arial";
    ctx.fillStyle = 'rgb(255, 255, 255)';
    ctx.fillText("Level: " + level, 1225, 150 + y_space_over);
    ctx.fillText("Online: " + online, 1225, 180 + y_space_over);
    /** remember arrays start at zero so minus 1 for level */
    ctx.fillText("Highscore: " + my_highscores[level - 1], 1225, 210 + y_space_over);
    ctx.fillText("Points: " + my_points, 1225, 240 + y_space_over);

    // black shadow remove
    ctx.shadowColor = "white";
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;
}

function christian_cross_symbol (x, y) {
    var move_cross_y = -20;
    var move_cross_x = 0;

    // black shadow add
    ctx.shadowColor = "black";
    ctx.shadowBlur = 3;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;
    
    ctx.fillStyle = 'rgb(200, 144, 2)';
    ctx.fillRect(x + 50 + move_cross_x, y + 0 + move_cross_y, 25, 180);
    ctx.fillRect(x + 2 + move_cross_x, y + 40 + move_cross_y, 120, 25);
    
    ctx.font = "15px Arial";
    ctx.fillStyle = 'rgb(255, 255, 255)';
    ctx.fillText("Christ has set me free!", x -30, 450);


    // black shadow remove
    ctx.shadowColor = "white";
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;


}

function display_Game_Time (time_alloted_for_each_game) {
    var game_time = (time_alloted_for_each_game - timer);

    if (game_time <= 0) {
        game_finished = true;
    }

    
    var x_baseline = 1250;
    var y_baseline = 100;

    // dark black border next to back layer for clock back layer
    ctx.fillStyle = 'rgb(255, 255, 255)';
    ctx.fillRect(x_baseline - 53, 0, 5, height_of_grid_background);

    // clock background also edge of the game screen
    var gradient = ctx.createLinearGradient(x_baseline - 50, 0, canvas.width, 0);
    gradient.addColorStop(0, 'rgb(10, 132, 250, 0.3)');     // Start color (0%)
    gradient.addColorStop(1, 'rgb(10, 122, 144, 0.3)');    // End color (100%)
    ctx.fillStyle = gradient;
    ctx.fillRect(x_baseline - 50, 0, canvas.width, height_of_grid_background);
    
    var x_over = 0;
    if (game_time < 10) {
        x_over += 17.5;
    }

    ctx.drawImage(clock, x_baseline - 25, y_baseline -75, 115, 115);

    const clock_ticker_x_pos = 1281;
    const clock_ticker_y_pos = 47.5;
    const clock_ticker_width = 3;
    const clock_ticker_height = 70;

    const date = new Date();
    const milisecond = date.getMilliseconds();
    const minute = date.getMinutes();
    var hour = ((date.getHours() + (minute/60)));
    // console.log(date.getHours());
    if (hour == 0) {
        // that's 12 AM the start of a new day
        hour = 12;
    } else {
        if (hour > 12) {
            hour -= 12;
        }
    }
    if (game_time > 60) {
        draw_clock_red_ticker(clock_ticker_x_pos, clock_ticker_y_pos, clock_ticker_width, clock_ticker_height, 60 * 6, minute * 6, hour * 30);
    } else if (game_time >= 0) {
        draw_clock_red_ticker(clock_ticker_x_pos, clock_ticker_y_pos, clock_ticker_width, clock_ticker_height, game_time * 6, minute * 6, hour * 30);
    } else {
        draw_clock_red_ticker(clock_ticker_x_pos, clock_ticker_y_pos, clock_ticker_width, clock_ticker_height, 0, minute * 6, hour * 30);
    }

    ctx.font = "60px Arial";
    

    // // drop shadow behind timer
    // ctx.fillStyle = 'rgb(0, 0, 0)';
    // if (game_time >= 0) {
    //     ctx.fillText(game_time, (x_baseline - 3) + x_over, (y_baseline + 3));
    // } else {
    //     /* there's no point of displaying negative times, just let it be zero, negative numbers should be hidden */
    //     ctx.fillText(0, (x_baseline - 3) + x_over, (y_baseline + 3));
    // }

    if (game_time > 20) {
        ctx.fillStyle = 'rgb(7, 239, 11)';
    } else if (game_time > 10) {
        ctx.fillStyle = 'rgb(255, 251, 0)';
    } else if (game_time > 5) {
        ctx.fillStyle = 'rgb(255, 157, 0)';
    } else {
        ctx.fillStyle = 'rgb(255, 0, 0)';
    }
    /* real time color, based off of how much time is left, starts green, then
     yellow, orange, then red */


        // black shadow add
        ctx.shadowColor = "black";
        ctx.shadowBlur = 2;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;

        var bolden_text = 6;
        for (let i = 0; i < bolden_text; i++) {
            if (game_time > 60) {
                // game starts after 3 seconds, that's when the timer hits 60
                ctx.fillText(60, x_baseline + x_over, y_baseline + 3);
            } else if (game_time >= 0) {
                ctx.fillText(game_time, x_baseline + x_over, y_baseline + 3);
            } else {
                /* there's no point of displaying negative times, just let it be zero, negative numbers should be hidden */
                ctx.fillText(0, x_baseline + x_over, y_baseline + 3);
            }
        }

        
        
        // black shadow remove
        ctx.shadowColor = "white";
        ctx.shadowBlur = 0;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;

    display_other_game_information();
    christian_cross_symbol(x_baseline + 150, y_baseline + 160);

}

var height_of_grid_background = 460;
/**
 * just declaring it outside here, so it can be accessible for the highscore bar,
 *  note whatever number is here doesn't matter because it might be changed 
 * inside the function, draw_game_grid
 *  */ 
var wedge_height = 3;

function draw_grid_background (x_baseline) {
    // sky background
    var gradient = ctx.createLinearGradient(0, 0, 0, height_of_grid_background);

    if (day_time == true) {
        gradient.addColorStop(0, 'rgb(1, 136, 255)');     // Start color (0%)
        gradient.addColorStop(0.6, 'rgb(0, 224, 254)')
        gradient.addColorStop(1, 'rgb(104, 247, 255)');    // End color (100%)
    } else {
        gradient.addColorStop(0, 'rgb(21, 0, 63)');     // Start color (0%)
        gradient.addColorStop(1, 'rgb(255, 0, 247)');    // End color (100%)

    }
    ctx.fillStyle = gradient;
    // ctx.fillStyle = 'rgb(10, 132, 193)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);


    // moon or sun depending on time of day
    var circle_size = 50;

    function finish_sun_or_moon_drawing () {
        // ctx.strokeStyle = 'rgba(0, 0, 0, 0.9)';          // Set outline color
        ctx.lineWidth = 1;                     // Set outline thickness
        ctx.fill();  
        // ctx.stroke();
    }

    
    function draw_sun_or_moon () {
        ctx.beginPath();
        // x, y, radius, start point circumference, end point circumference
        ctx.arc(1180, 20, circle_size, 0, 2 * Math.PI);
        if (day_time == true) {
            // yellow shadow add
           ctx.shadowColor = 'rgb(242, 255, 2)';
           ctx.shadowBlur = 70;
           ctx.shadowOffsetX = 0;
           ctx.shadowOffsetY = 0;
           
           var bolden_text = 30;
            for (let i = 0; i < bolden_text; i++) {
                ctx.fillStyle = 'rgba(242, 255, 2, 0.1)';
                finish_sun_or_moon_drawing();
            }

            // black shadow remove
            ctx.shadowColor = "white";
            ctx.shadowBlur = 0;
            ctx.shadowOffsetX = 0;
            ctx.shadowOffsetY = 0;
        } else {
            // yellow shadow add
           ctx.shadowColor = 'rgb(251, 251, 251)';
           ctx.shadowBlur = 70;
           ctx.shadowOffsetX = 0;
           ctx.shadowOffsetY = 0;

           var bolden_text = 30;
            for (let i = 0; i < bolden_text; i++) {
                ctx.fillStyle = 'rgba(251, 251, 251, 0.1)';
                finish_sun_or_moon_drawing();
            }


            // shadow remove
            ctx.shadowColor = "white";
            ctx.shadowBlur = 0;
            ctx.shadowOffsetX = 0;
            ctx.shadowOffsetY = 0;
        }
    }

    draw_sun_or_moon();
    

    let_it_snow();

    /* grid background | was supposed to be the white layer rectangle in the middle, although I'm going
     to remove it completely */
    ctx.fillStyle = 'rgba(255, 255, 255, 0)';
    ctx.fillRect(x_baseline, 0, 920, height_of_grid_background);


}
function draw_game_grid () {

    var x_baseline = 341;
    var grid_size = 2.5;

    draw_grid_background(x_baseline);
    
    // first tick, start of the race track
    ctx.fillStyle = 'rgb(255, 255, 255)';
    ctx.fillRect(x_baseline - 3, 0, grid_size * 3, height_of_grid_background);
    
    /**Let's not pretend that hackers don't exist, if they somehow do manage to hack the game
     * I still want it to look pretty, right? That's why I set amount_of_ticks to 1000!
    */
   var amount_of_ticks = 1000;
   
   // grid line ticks
   const end_of_grid_background = 1198;
   for (let i = 0; i < amount_of_ticks; i++) {
       ctx.fillStyle = 'rgba(253, 252, 252, 0.3)';
       const each_ticks_position = x_baseline + ((i * 500)/x_bar_divider); 
       if (each_ticks_position < end_of_grid_background) {
           // only draw the tick if it is less then the end of the grid background position
           ctx.fillRect(each_ticks_position, 0, grid_size, height_of_grid_background);
       }
    }
    
    // white wedge between end of grid and questions background
    wedge_height = 3;
    ctx.fillStyle = 'rgb(255, 255, 255)';
    ctx.fillRect(0, height_of_grid_background - wedge_height, end_of_grid_background, wedge_height);

}

function draw_beat_highscore_bar (start_x, move_x) {
    var size_of_bar = 6;

     // black shadow add
    ctx.shadowColor = "white";
    ctx.shadowBlur = 3;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;
    
    if (i_am_a_boy == true) {
        ctx.fillStyle = 'rgb(119, 255, 0)';
    } else {
        if (i_am_a_girl == true) {
            ctx.fillStyle = 'rgb(255, 50, 194)';
        }
    }
    // only draw the highscore bar if it is less then the end of the grid background position
    const end_of_grid_background = 1198;
    const highscore_bars_position = start_x + move_x;
    if (highscore_bars_position < end_of_grid_background) {
        ctx.fillRect(highscore_bars_position, 0, size_of_bar, height_of_grid_background - wedge_height);
    }

    // black shadow remove
    ctx.shadowColor = "white";
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;
}

var sent_back_times = 0;
var already_sent_back = false;
function draw_points_as_bar_graph(y_bibletars_box_spacing, y_baseline) {
    my_game.everyones_points[0] = this_game_points;
    var bar_speed_x = 200;
    var bar_x_starting_point = 340;

    draw_beat_highscore_bar( bar_x_starting_point , ((my_highscores[level - 1] * bar_speed_x) / x_bar_divider));

    var amount_of_players_to_show;
    if (my_game.num_of_people_in_room <= 1) {
        // versing robots
        amount_of_players_to_show = 4;
    } else {
        // versing real humans
        amount_of_players_to_show = my_game.num_of_people_in_room;
    }
    for (let i = 0; i < amount_of_players_to_show; i++) {
        const each_players_points = Math.round(my_game.everyones_points[i]);
        var animate_each_point = my_game.everyone_animate_bar_x[i];

        /** 0.035, is the ORIGINAL and sweet spot for the animate_bar_x_speed variable, but now
         * our new sweet spot is 0.100
         */
        var animate_bar_x_speed = 0.100;

        /** This deals with the bar number animation stuff */
        if (my_game.everyone_animate_bar_x[i] < each_players_points) {
            my_game.everyone_animate_bar_x[i] += animate_bar_x_speed;
        }

        /* makes the end of the rectangle rounded instead of flat */
        const round_bar_graph_ends = [0, 60, 60, 0];
        

        if (each_players_points > 0) {
            // only draw the bar graph if the player's points is greater than 0
            // bar graph black color back layer
            ctx.fillStyle = 'rgb(0,0,0)';
            ctx.beginPath();
            ctx.roundRect(bar_x_starting_point , y_baseline + 10 + (i * y_bibletars_box_spacing) -1, ((animate_each_point * bar_speed_x) / x_bar_divider) + 1 , 60 + 2, round_bar_graph_ends);
            ctx.fill();
        }

        // black shadow add
        if (day_time == true) {
            ctx.shadowColor = 'rgba(0, 0, 0, 0.5)';
        } else {
            ctx.shadowColor = 'rgba(255, 255, 255, 0.5)';
        }
        ctx.shadowBlur = 5;
        ctx.shadowOffsetX = 1;
        ctx.shadowOffsetY = 2;

        var height_of_bar = 60;
        var y_starting_point = y_baseline + 10 + (i * y_bibletars_box_spacing);
        var y_ending_point = (y_starting_point + height_of_bar);

        function dead_bar_graph () {
            /** Once a player gets 5 questions wrong and they become a spectator, their
             * bar graph which displays their points become grey, it kind of looks like 
             * the life has been sucked out of their bar. As well as it also helps other players
             * or onlookers to know that this player or another player has lost with just a 
             * quick glance.
             */
            gradient.addColorStop(0, 'rgb(51, 51, 51)');
            gradient.addColorStop(0.5, 'rgb(252, 249, 249)');
            gradient.addColorStop(1, 'rgb(152, 150, 150)');
        }

        // real bar graph color
        if (i == 0) {
            var gradient = ctx.createLinearGradient(0, y_starting_point, 0, y_ending_point);
            if (my_game.questions_wrong[i] < 5) {
                gradient.addColorStop(0, 'rgb(109, 0, 0)');
                gradient.addColorStop(0.5, 'rgb(255, 0, 0)');
                gradient.addColorStop(1, 'rgb(255, 86, 86)');
            } else {
                dead_bar_graph();
            }
            ctx.fillStyle = gradient;
            // ctx.fillStyle = 'rgb(197, 11, 11)';
        } else if (i == 1) {
            var gradient = ctx.createLinearGradient(0, y_starting_point, 0, y_ending_point);
            if (my_game.questions_wrong[i] < 5) {
                gradient.addColorStop(0, 'rgb(78, 0, 117)');
                gradient.addColorStop(0.5, 'rgb(170, 0, 255)');
                gradient.addColorStop(1, 'rgb(201, 94, 255)');
            } else {
                dead_bar_graph();
            }
            ctx.fillStyle = gradient;
            // ctx.fillStyle = 'rgb(135, 11, 197)';
        } else if (i == 2) {
            var gradient = ctx.createLinearGradient(0, y_starting_point, 0, y_ending_point);
            if (my_game.questions_wrong[i] < 5) {
                gradient.addColorStop(0, 'rgb(125, 127, 0)');
                gradient.addColorStop(0.5, 'rgb(251, 255, 0)');
                gradient.addColorStop(1, 'rgb(253, 255, 146)');
            } else {
                dead_bar_graph();
            }
            ctx.fillStyle = gradient;
            // ctx.fillStyle = 'rgb(224, 249, 2)';
        } else if (i == 3) {
            var gradient = ctx.createLinearGradient(0, y_starting_point, 0, y_ending_point);
            if (my_game.questions_wrong[i] < 5) {
                gradient.addColorStop(0, 'rgb(0, 102, 14)');
                gradient.addColorStop(0.5, 'rgb(0, 255, 34)');
                gradient.addColorStop(1, 'rgb(126, 255, 143)');
            } else {
                dead_bar_graph();
            }
            ctx.fillStyle = gradient;
            // ctx.fillStyle = 'rgb(11, 197, 36)';
        }

        // Displays bar graph
        if (each_players_points > 0) {
            // only draw the bar graph if the player's points is greater than 0
            ctx.beginPath();
            ctx.roundRect(bar_x_starting_point , y_starting_point, ((animate_each_point * bar_speed_x) / x_bar_divider) , height_of_bar, round_bar_graph_ends);
            ctx.fill();
        }

        // black shadow remove
        ctx.shadowColor = "white";
        ctx.shadowBlur = 0;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;

        // Display Numbers
        ctx.font = "50px Arial";
        /* Note: Math.abs ensure the negative signs are ignored
        moving the numbers back based off of it's length, or else, the end of the
        number will slide off the bar graph (lengthOfPointsNum) once it gets to higher digits */
        const lengthOfPointsNum = Math.abs(each_players_points).toString().length;
        // black shadow add
        ctx.shadowColor = "black";
        ctx.shadowBlur = 3;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;

        const num_display_p_back = 20;
        const final_placement_x_pos_for_numbers_on_bar = (bar_x_starting_point - num_display_p_back) + (-1 * (lengthOfPointsNum * 30)) + ((animate_each_point * bar_speed_x) / x_bar_divider);
        const final_placement_ignoring_digits_push_back = (bar_x_starting_point - num_display_p_back) -30 + ((animate_each_point * bar_speed_x) / x_bar_divider);

        // points must be greater than 0 and past the starting track for ticks to be shown
        if (each_players_points > 0 && (final_placement_ignoring_digits_push_back) > 320) {
            // only write down the player's points if it is greater than 0
            ctx.fillStyle = 'rgb(8, 8, 8)';
            ctx.fillText(each_players_points, final_placement_x_pos_for_numbers_on_bar, y_baseline + 55 + (i * y_bibletars_box_spacing));
            if (my_game.questions_wrong[i] < 5) {
                ctx.fillStyle = 'rgb(255, 255, 255)';
            } else {
                ctx.fillStyle = 'rgb(251, 5, 5)';
            }
            ctx.fillText(each_players_points, final_placement_x_pos_for_numbers_on_bar + 3, y_baseline + 55 + (i * y_bibletars_box_spacing) -1);
        }
        
        // black shadow remove
        ctx.shadowColor = "white";
        ctx.shadowBlur = 0;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;



        var size_of_bar = ((animate_each_point * bar_speed_x) / x_bar_divider);
        const end_of_game_screen_bar_mark = 857;
        if (size_of_bar > end_of_game_screen_bar_mark) {
            /* send bar graph back to it passes the end of game screen land mark */
            if (already_sent_back == false) {
                /* might happen more than one time because x_bar_divider takes time to get 
                it back enough before the outer if statement is no longer true */
                sent_back_times += 1;
                already_sent_back = true;
            }
        }

    }

    // makes smooth camera bar graph go back
    const divide_bar_speed = 0.03;
    // x_bar_divider starts at 1, but sent_back_times starts at 0, that's why I did + 1
    const exponential_growth_bar_num = 2;
    const exponential_sent_back_times = ((sent_back_times + 1) **exponential_growth_bar_num);
    if (x_bar_divider < (exponential_sent_back_times)) {
        x_bar_divider += divide_bar_speed;
        // console.log("x_bar_diver:" + x_bar_divider);
        // console.log("Sent back times: " + (sent_back_times + 1));
    } else {
        // once we're finished
        already_sent_back = false;
    }
}

var object_to_use = my_game;
var print_corrupted_image_alert = 0;
function draw_players_bibletars(index_loop, unchanged_loop) {
    /** This function draws the background, face, shirt, eyes, and etc for each player that playing
     * in my game
     */


    function load_bibletar_data(bibletar_part) {
        /** load new data into an array */
        img_background = new Image();
        img_face = new Image();
        img_shirt = new Image();
        img_glasses = new Image();
        img_hats = new Image();
        img_eyes = new Image();
        img_eyebrows = new Image();
        img_noses = new Image();
        img_mouths = new Image();
        img_hair = new Image();
        img_prevent_bug = new Image();

        /** Have to recalculate the src link based off of their bibletar which is 
         * their bibletar svg
         */
        if (home_page == 1) {
            object_to_use = friends;
        } else {
            object_to_use = my_game;
        }

        img_background.src = "./images/background" + object_to_use.bibletar[index_loop][1] + ".svg";
        img_eyes.src = "./images/eyes" + object_to_use.bibletar[index_loop][6] + ".svg";
        img_noses.src = "./images/noses" + object_to_use.bibletar[index_loop][8] + ".svg";
        if (object_to_use.bibletar[index_loop][0] == 1) {
            /** it is a boy */
            img_face.src = "./images/face_men" + object_to_use.bibletar[index_loop][2] + ".svg";
            img_shirt.src = "./images/shirt_men" + object_to_use.bibletar[index_loop][3] + ".svg";
            img_glasses.src = "./images/glasses_men" + object_to_use.bibletar[index_loop][4] + ".svg";
            img_hats.src = "./images/hats_men" + object_to_use.bibletar[index_loop][5] + ".svg";
            img_eyebrows.src = "./images/eyebrows_men" + object_to_use.bibletar[index_loop][7] + ".svg";
            img_mouths.src = "./images/mouths_men" + object_to_use.bibletar[index_loop][9] + ".svg";
            img_hair.src = "./images/hair_men" + object_to_use.bibletar[index_loop][10] + ".svg";
        } else {
            if (object_to_use.bibletar[index_loop][0] == 2) {
                /** it is a girl */
                img_face.src = "./images/face_women" + object_to_use.bibletar[index_loop][2] + ".svg";
                img_shirt.src = "./images/shirt_women" + object_to_use.bibletar[index_loop][3] + ".svg";
                img_glasses.src = "./images/glasses_women" + object_to_use.bibletar[index_loop][4] + ".svg";
                img_hats.src = "./images/hats_women" + object_to_use.bibletar[index_loop][5] + ".svg";
                img_eyebrows.src = "./images/eyebrows_women" + object_to_use.bibletar[index_loop][7] + ".svg";
                img_mouths.src = "./images/mouths_women" + object_to_use.bibletar[index_loop][9] + ".svg";
                img_hair.src = "./images/hair_women" + object_to_use.bibletar[index_loop][10] + ".svg";
            }
        }
        img_prevent_bug.src = "./images/hair_men" + 1 + ".svg";

        if (bibletar_part == 1) {
            return img_background;
        }
        if (bibletar_part == 2) {
            return img_face;
        }
        if (bibletar_part == 3) {
            return img_shirt;
        }
        if (bibletar_part == 4) {
            return img_glasses;
        }
        if (bibletar_part == 5) {
            return img_hats;
        }
        if (bibletar_part == 6) {
            return img_eyes;
        }
        if (bibletar_part == 7) {
            return img_eyebrows;
        }
        if (bibletar_part == 8) {
            return img_noses;
        }
        if (bibletar_part == 9) {
            return img_mouths;
        }
        if (bibletar_part == 10) {
            return img_hair;
        }
        if (bibletar_part == 11) {
            return img_prevent_bug;
        }

    }
    // end of load_bibletar_data function

    /** put data into the right index in the array */
    if(img_background_sources[index_loop] == null) {
            img_background_sources[index_loop] = load_bibletar_data(1);
    }
    if(img_face_sources[index_loop] == null) {
            img_face_sources[index_loop] = load_bibletar_data(2);
    }
    if(img_shirt_sources[index_loop] == null) {
            img_shirt_sources[index_loop] = load_bibletar_data(3);
    }
    if(img_glasses_sources[index_loop] == null) {
            img_glasses_sources[index_loop] = load_bibletar_data(4);
    }
    if(img_hats_sources[index_loop] == null) {
            img_hats_sources[index_loop] = load_bibletar_data(5);
    }
    if(img_eyes_sources[index_loop] == null) {
            img_eyes_sources[index_loop] = load_bibletar_data(6);
    }
    if(img_eyebrows_sources[index_loop] == null) {
            img_eyebrows_sources[index_loop] = load_bibletar_data(7);
    }
    if(img_noses_sources[index_loop] == null) {
            img_noses_sources[index_loop] = load_bibletar_data(8);
    }
    if(img_mouths_sources[index_loop] == null) {
            img_mouths_sources[index_loop] = load_bibletar_data(9);
    }
    if(img_hair_sources[index_loop] == null) {
            img_hair_sources[index_loop] = load_bibletar_data(10);
    }
    if(img_prevent_bug_sources[index_loop] == null) {
            img_prevent_bug_sources[index_loop] = load_bibletar_data(11);
    }
    

    var he_is_a_boy = false;
    var he_is_a_girl = false;
    if (object_to_use.bibletar[index_loop][0] == 1) {
        he_is_a_boy = true;
    } else {
        if (object_to_use.bibletar[index_loop][0] == 2) {
            he_is_a_girl = true;
        }
    }

    /**The data has been stored now you can start using it */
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
        var specific_drawing = object_to_use.bibletar[index_loop][type_of_drawing];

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

            if (he_is_a_boy == true) {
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
                if (he_is_a_girl == true ) {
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
            if (he_is_a_boy == true) {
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
                if (he_is_a_girl == true) {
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
            if (he_is_a_boy == true) {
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
                if (he_is_a_girl == true) {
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
        /**Because this is being drawn in the actual match, the size of these bibletars should be incredibly
         * smaller
         */

        // final instructions before last draw, shift bibletar parts over
        my_pixels_height = (my_pixels_height/3);
        my_pixels_width = (my_pixels_width/3);

        /** So I got the defaults down, which work in the most general cases, but it has now come to my 
         * attention that it doesn't work for everything, so I now have even more work to do, and have to
         * NOT resize, but adjust the x and y coordinates for some other stuff too. Man, this work is so
         * much! But it's worth it in the end.
         */
        // background
        if (type_of_drawing == 1) {
            // nothing, already in the right place
        }
        // face
        if (type_of_drawing == 2) {
            // default
            x_pos_ribp -= 58;
            y_pos_ribp -= 29.5;
        }
        // shirt
        if (type_of_drawing == 3) {
            // default
            x_pos_ribp -= 64;
            y_pos_ribp -= 133;

            if (he_is_a_boy == true) {
                if (specific_drawing >= 38 && specific_drawing <= 57 || specific_drawing == 30) {
                     x_pos_ribp += 3.5;
                     y_pos_ribp -= -6;
                }
                if (specific_drawing >= 58 && specific_drawing <= 62) {
                     x_pos_ribp += 2.5;
                     y_pos_ribp += 3;
                }
                if (specific_drawing >= 69 && specific_drawing <= 74) {
                    x_pos_ribp += 6;
                    y_pos_ribp -= -6;
                }
                if (specific_drawing == 82) {
                    x_pos_ribp -= -3.5;
                    y_pos_ribp += 5;
                }
                if (specific_drawing == 85) {
                    x_pos_ribp -= -1;
                    y_pos_ribp += 35;
                }
            } else {
                if (he_is_a_girl == true) {
                    if (specific_drawing == 2) {
                        x_pos_ribp -= -4;
                        y_pos_ribp -= -3;
                    }
                    if (specific_drawing == 27) {
                        x_pos_ribp += 5.5;
                        y_pos_ribp += 3;
                    }
                    if (specific_drawing == 28) {
                        x_pos_ribp += 0.7;
                        y_pos_ribp -= -3;
                    }
                }
            }
        }
        // glasses
        if (type_of_drawing == 4) {
            // default
            x_pos_ribp -= 71;
            y_pos_ribp -= 62;
            if (he_is_a_boy) {
                if (specific_drawing == 45 || specific_drawing == 46) {
                    x_pos_ribp -= 1;
                    y_pos_ribp += 3;
                }
                if (specific_drawing == 60 || specific_drawing == 61) {
                    x_pos_ribp += 11;
                    y_pos_ribp += 35.5;
                }
            } else {
                if (he_is_a_girl == true) {
                    if (specific_drawing == 22) {
                        x_pos_ribp += 11;
                        y_pos_ribp += 35.5;
                    }
                }
            }
        }
        // hats
        if (type_of_drawing == 5) {
            // default
            x_pos_ribp -= 51;
            y_pos_ribp -= 20;

            if (he_is_a_boy == true) {
                if (specific_drawing >= 9 && specific_drawing <= 17) {
                    x_pos_ribp -= -3;
                    y_pos_ribp += 20;
                }
                if (specific_drawing >= 18 && specific_drawing <= 22) {
                    x_pos_ribp -= 22;
                    y_pos_ribp += 20;
                }
                if (specific_drawing == 23) {
                    x_pos_ribp -= -5;
                    y_pos_ribp += 87;
                }
                if (specific_drawing == 24) {
                    x_pos_ribp -= 21;
                    y_pos_ribp += 38;
                }
                if (specific_drawing >= 25 && specific_drawing <= 27 || specific_drawing == 31) {
                    x_pos_ribp -= -1;
                    y_pos_ribp += 44;
                }
                if (specific_drawing == 29) {
                    x_pos_ribp -= 3;
                    y_pos_ribp += 46;
                }
                if (specific_drawing == 30 || specific_drawing >= 32 && specific_drawing <= 39) {
                    x_pos_ribp -= -4;
                    y_pos_ribp += 17.5;
                }
                if (specific_drawing >= 40 && specific_drawing <= 42) {
                    x_pos_ribp -= -10;
                    y_pos_ribp += 28.5;
                }
                if (specific_drawing == 43 || specific_drawing >= 45 && specific_drawing <= 48) {
                    x_pos_ribp -= -1;
                    y_pos_ribp += 7.5;
                }
                if (specific_drawing == 44) {
                    x_pos_ribp -= 15;
                    y_pos_ribp += 23.5;
                }
                if (specific_drawing >= 49 && specific_drawing <= 53) {
                    x_pos_ribp -= 17;
                    y_pos_ribp += 9.5;
                }
                if (specific_drawing >= 54 && specific_drawing <= 57) {
                    x_pos_ribp -= 17;
                    y_pos_ribp += 43.5;
                }
                if (specific_drawing >= 58 && specific_drawing <= 65) {
                    x_pos_ribp -= 10;
                    y_pos_ribp += 12.5;
                }
                if (specific_drawing >= 66 && specific_drawing <= 67) {
                    x_pos_ribp -= 5;
                    y_pos_ribp += 41.5;
                }
                if (specific_drawing >= 68 && specific_drawing <= 71) {
                    x_pos_ribp -= 24;
                    y_pos_ribp -= 14.5;
                }
                if (specific_drawing >= 72 && specific_drawing <= 73) {
                    x_pos_ribp -= 20;
                    y_pos_ribp += 32.5;
                }
                if (specific_drawing == 74) {
                    x_pos_ribp -= -3;
                    y_pos_ribp += 36.5;
                }
                if (specific_drawing == 75) {
                    x_pos_ribp -= -6;
                    y_pos_ribp += 33.5;
                }
                if (specific_drawing >= 76 && specific_drawing <= 77) {
                    x_pos_ribp -= -10;
                    y_pos_ribp += 13.5;
                }
                if (specific_drawing == 78) {
                    x_pos_ribp -= 15;
                    y_pos_ribp += 7.5;
                }
                if (specific_drawing == 79) {
                    x_pos_ribp -= 33;
                    y_pos_ribp += 28.5;
                }
                if (specific_drawing >= 80 && specific_drawing <= 82) {
                    x_pos_ribp -= 22;
                    y_pos_ribp += 23.5;
                }
                if (specific_drawing >= 83 && specific_drawing <= 95) {
                    x_pos_ribp -= 20;
                    y_pos_ribp += 21.5;
                }
                if (specific_drawing >= 96 && specific_drawing <= 104) {
                    x_pos_ribp -= 20;
                    y_pos_ribp += 1;
                }
                if (specific_drawing >= 105 && specific_drawing <= 109) {
                    x_pos_ribp -= 26.5;
                    y_pos_ribp += 67;
                }
                if (specific_drawing >= 110 && specific_drawing <= 111) {
                    x_pos_ribp -= -2;
                    y_pos_ribp += 13;
                }
                if (specific_drawing == 112) {
                    x_pos_ribp -= 22;
                    y_pos_ribp += 20;
                }
                if (specific_drawing == 113) {
                    x_pos_ribp -= 19;
                    y_pos_ribp += 26;
                }
                if (specific_drawing >= 114 && specific_drawing <= 120) {
                    x_pos_ribp -= 1;
                    y_pos_ribp += 16;
                }
                if (specific_drawing >= 121 && specific_drawing <= 127) {
                    x_pos_ribp -= -1;
                    y_pos_ribp += 26;
                }
                if (specific_drawing >= 128 && specific_drawing <= 129) {
                    x_pos_ribp -= 6;
                    y_pos_ribp += 64;
                }
                if (specific_drawing == 130) {
                    x_pos_ribp -= 5;
                    y_pos_ribp += 10;
                }
                if (specific_drawing == 132) {
                    x_pos_ribp -= 17;
                    y_pos_ribp += 43;
                }
                if (specific_drawing >= 133 && specific_drawing <= 136) {
                    x_pos_ribp -= -2;
                    y_pos_ribp += 5;
                }
                if (specific_drawing >= 137 && specific_drawing <= 140) {
                    x_pos_ribp -= -2.5;
                    y_pos_ribp += 5;
                }
                if (specific_drawing >= 141 && specific_drawing <= 144) {
                    x_pos_ribp -= 33.5;
                    y_pos_ribp += -102;
                }
                if (specific_drawing >= 145 && specific_drawing <= 148) {
                    x_pos_ribp -= 9.5;
                    y_pos_ribp += -59.5;
                }
                if (specific_drawing >= 149 && specific_drawing <= 152) {
                    x_pos_ribp -= 11.5;
                    y_pos_ribp += -56;
                }
                if (specific_drawing >= 153 && specific_drawing <= 161) {
                    x_pos_ribp -= -1;
                    y_pos_ribp += 0;
                }
                if (specific_drawing >= 163 && specific_drawing <= 166) {
                    x_pos_ribp -= 2.5;
                    y_pos_ribp += 33;
                }
                if (specific_drawing >= 167 && specific_drawing <= 169) {
                    x_pos_ribp -= -19.8;
                    y_pos_ribp += 10;
                }
                if (specific_drawing >= 170 && specific_drawing <= 172) {
                    x_pos_ribp -= -11.8;
                    y_pos_ribp += 7;
                }
                if (specific_drawing == 173) {
                    x_pos_ribp -= 0;
                    y_pos_ribp += 3;
                }
                if (specific_drawing == 174) {
                    x_pos_ribp -= 10;
                    y_pos_ribp += 25;
                }
                if (specific_drawing == 175) {
                    x_pos_ribp -= 16;
                    y_pos_ribp += 18.5;
                }
                if (specific_drawing >= 176 && specific_drawing <= 177) {
                    x_pos_ribp -= 12.5;
                    y_pos_ribp += 58.5;
                }
                if (specific_drawing == 178) {
                    x_pos_ribp -= 13.5;
                    y_pos_ribp += 72.5;
                }
                if (specific_drawing >= 179 && specific_drawing <= 180) {
                    x_pos_ribp -= 17.5;
                    y_pos_ribp += 17.5;
                }
                if (specific_drawing >= 183 && specific_drawing <= 187) {
                    x_pos_ribp -= 45.5;
                    y_pos_ribp += 17.5;
                }
                if (specific_drawing >= 190 && specific_drawing <= 193) {
                    x_pos_ribp -= 20;
                    y_pos_ribp += 45;
                }
                if (specific_drawing >= 195 && specific_drawing <= 197) {
                    x_pos_ribp -= 21;
                    y_pos_ribp += 50;
                }
            } else {
                if (he_is_a_girl == true) {
                    if (specific_drawing >= 2 && specific_drawing <= 3) {
                        x_pos_ribp -= 60;
                        y_pos_ribp -= 5;
                    }
                    if (specific_drawing == 4) {
                        x_pos_ribp -= 21;
                        y_pos_ribp += 48;
                    }
                    if (specific_drawing >= 8 && specific_drawing <= 9) {
                        x_pos_ribp -= 20;
                        y_pos_ribp += 17;
                    }
                    if (specific_drawing == 10) {
                        x_pos_ribp -= 24;
                        y_pos_ribp += 35;
                    }
                    if (specific_drawing >= 11 && specific_drawing <= 13) {
                        x_pos_ribp += 18;
                        y_pos_ribp += 15;
                    }
                    if (specific_drawing == 14) {
                        x_pos_ribp += 1;
                        y_pos_ribp += 15;
                    }
                    if (specific_drawing >= 15 && specific_drawing <= 16) {
                        x_pos_ribp -= 14.5;
                        y_pos_ribp += 8;
                    }
                    if (specific_drawing == 17) {
                        x_pos_ribp -= 14.5;
                        y_pos_ribp += 34;
                    }
                    if (specific_drawing == 18) {
                        x_pos_ribp -= 19;
                        y_pos_ribp += 66.5;
                    }
                    if (specific_drawing >= 19 && specific_drawing <= 20) {
                        x_pos_ribp -= 10;
                        y_pos_ribp += 20;
                    }
                    if (specific_drawing >= 21 && specific_drawing <= 22) {
                        x_pos_ribp += 3.5;
                        y_pos_ribp += 3.5;
                    }
                    if (specific_drawing == 23) {
                        x_pos_ribp += 12.5;
                        y_pos_ribp += 4.5;
                    }
                    if (specific_drawing == 24) {
                        x_pos_ribp += 11.5;
                        y_pos_ribp += 6.5;
                    }
                    if (specific_drawing >= 25 && specific_drawing <= 34) {
                        x_pos_ribp -= 17.5;
                        y_pos_ribp += 26;
                    }
                    if (specific_drawing == 35) {
                        x_pos_ribp -= 14;
                        y_pos_ribp += 16;
                    }
                    if (specific_drawing == 36) {
                        x_pos_ribp -= 21;
                        y_pos_ribp += 54.5;
                    }
                    if (specific_drawing == 37) {
                        x_pos_ribp -= 20;
                        y_pos_ribp += 14;
                    }
                    if (specific_drawing == 38) {
                        x_pos_ribp -= 15;
                        y_pos_ribp += -3;
                    }
                    if (specific_drawing >= 39 && specific_drawing <= 41) {
                        x_pos_ribp -= -71;
                        y_pos_ribp += 19;
                    }
                    if (specific_drawing >= 42 && specific_drawing <= 44) {
                        x_pos_ribp -= -55;
                        y_pos_ribp += 49;
                    }
                    if (specific_drawing == 45) {
                        x_pos_ribp -= 38;
                        y_pos_ribp += 37;
                    }
                    if (specific_drawing >= 46 && specific_drawing <= 48) {
                        x_pos_ribp -= -30;
                        y_pos_ribp += 33;
                    }
                    if (specific_drawing >= 49 && specific_drawing <= 51) {
                        x_pos_ribp -= -22.5;
                        y_pos_ribp += 25;
                    }
                }
            }
        }
        // eyes
        if (type_of_drawing == 6) {
            // default
            x_pos_ribp -= 91.5;
            y_pos_ribp -= 66;
        }
        // eyebrows
        if (type_of_drawing == 7) {
            // default
            x_pos_ribp -= 89;
            y_pos_ribp -= 58;
        }
        // noses
        if (type_of_drawing == 8) {
            // default
            x_pos_ribp -= 115;
            y_pos_ribp -= 79;
            if(specific_drawing == 4 || specific_drawing == 11 || specific_drawing == 12) {
                x_pos_ribp -= 0;
                y_pos_ribp -= 7;
            }
            if(specific_drawing == 6) {
                x_pos_ribp -= -3;
                y_pos_ribp -= 0;
            }
            if(specific_drawing == 8) {
                x_pos_ribp += 2;
                y_pos_ribp -= 0;
            }
            if(specific_drawing == 9) {
                x_pos_ribp -= -1;
                y_pos_ribp -= 4;
            }
        }
        // mouths
        if (type_of_drawing == 9) {
            // default
            x_pos_ribp -= 106;
            y_pos_ribp -= 105;
        }
        // hair
        if (type_of_drawing == 10) {
            // default
            x_pos_ribp -= 78;
            y_pos_ribp -= 23;

            if (he_is_a_boy == true) {
                if (specific_drawing >= 10 && specific_drawing <= 14) {
                    x_pos_ribp -= -13.3;
                    y_pos_ribp -= 5.0;
                }
                if (specific_drawing >= 15 && specific_drawing <= 20) {
                    x_pos_ribp -= -9;
                    y_pos_ribp -= -5.5;
                }
                if (specific_drawing >= 21 && specific_drawing <= 28) {
                    x_pos_ribp -= -3;
                    y_pos_ribp -= 0;
                }
                if (specific_drawing >= 29 && specific_drawing <= 35) {
                    x_pos_ribp -= 0;
                    y_pos_ribp -= 0;
                }
                if (specific_drawing >= 36 && specific_drawing <= 42) {
                    x_pos_ribp -= -3;
                    y_pos_ribp -= -14;
                }
                if (specific_drawing >= 43 && specific_drawing <= 49) {
                    x_pos_ribp -= -9;
                    y_pos_ribp -= 6;
                }
                if (specific_drawing >= 50 && specific_drawing <= 56) {
                    x_pos_ribp -= -33;
                    y_pos_ribp -= -4;
                }
                if (specific_drawing == 57) {
                    x_pos_ribp -= -10.5;
                    y_pos_ribp -= -16;
                }
                if (specific_drawing >= 58 && specific_drawing <= 63) {
                    x_pos_ribp -= -8.5;
                    y_pos_ribp -= -16;
                }
                if (specific_drawing == 64) {
                    x_pos_ribp -= -17.5;
                    y_pos_ribp -= -5;
                }
                if (specific_drawing >= 65 && specific_drawing <= 70) {
                    x_pos_ribp -= -17.5;
                    y_pos_ribp -= -2.5;
                }
                if (specific_drawing == 71 || specific_drawing == 72 || specific_drawing == 74 || specific_drawing == 76) {
                    x_pos_ribp -= 9;
                    y_pos_ribp -= 77;
                }
                if (specific_drawing == 73 && specific_drawing == 75 || specific_drawing == 77) {
                    x_pos_ribp -= -6.0;
                    y_pos_ribp -= 0.5;
                }
                if (specific_drawing == 79 || specific_drawing == 81 || specific_drawing == 83 || specific_drawing == 85 || specific_drawing == 87) {
                    x_pos_ribp -= -3.0;
                    y_pos_ribp -= 0.5;
                }
                if (specific_drawing == 78 || specific_drawing == 80 || specific_drawing == 82 || specific_drawing == 84 || specific_drawing == 86) {
                    x_pos_ribp -= 1.0;
                    y_pos_ribp -= 66.5;
                }
                if (specific_drawing >= 88 && specific_drawing <= 92) {
                    x_pos_ribp -= -4.0;
                    y_pos_ribp -= -0.5;
                }
                if (specific_drawing >= 93 && specific_drawing <= 98) {
                    x_pos_ribp -= -4.0;
                    y_pos_ribp -= -3.5;
                }
                if (specific_drawing >= 99 && specific_drawing <= 104) {
                    x_pos_ribp -= -4.0;
                    y_pos_ribp -= -7.5;
                }
            } else {
                if (he_is_a_girl == true) {
                    if (specific_drawing >= 1 && specific_drawing <= 5) {
                        x_pos_ribp -= -22;
                        y_pos_ribp -= -17;
                    }
                    if (specific_drawing >= 6 && specific_drawing <= 11) {
                        x_pos_ribp -= -9.5;
                        y_pos_ribp -= -41;
                    }
                    if (specific_drawing >= 12 && specific_drawing <= 17) {
                        x_pos_ribp -= -11;
                        y_pos_ribp -= -23;
                    }
                    if (specific_drawing >= 18 && specific_drawing <= 23) {
                        x_pos_ribp -= -11;
                        y_pos_ribp -= -10;
                    }
                    if (specific_drawing >= 24 && specific_drawing <= 29) {
                        x_pos_ribp -= -14.5;
                        y_pos_ribp -= 0;
                    }
                    if (specific_drawing >= 30 && specific_drawing <= 35) {
                        x_pos_ribp -= -17;
                        y_pos_ribp -= -8;
                    }
                    if (specific_drawing >= 36 && specific_drawing <= 41) {
                        x_pos_ribp -= -15;
                        y_pos_ribp -= -16;
                    }
                    if (specific_drawing >= 42 && specific_drawing <= 47) {
                        x_pos_ribp -= -33.5;
                        y_pos_ribp -= -10;
                    }
                    if (specific_drawing >= 48 && specific_drawing <= 53) {
                        x_pos_ribp -= -12;
                        y_pos_ribp -= -14.5;
                    }
                    if (specific_drawing >= 54 && specific_drawing <= 60) {
                        x_pos_ribp -= -37;
                        y_pos_ribp -= -6.9;
                    }
                }
            }
        }

        /* why did I add these constraints, well sometimes a player chooses images that don't exist, which is
        still possible do to some bad practices in client side scripting that I'm using, or sometimes
        when somebody switches from a boy bibletar to a girl bibletar, the file number for the image
        for the girl may not exist, so when the user is racing other players from around the world, the
        script will crash, because it is trying to draw an image that doesn't exist, in the console
        it will have an error like this:
        Uncaught InvalidStateError: Failed to execute 'drawImage' on 'CanvasRenderingContext2D': The HTMLImageElement provided is in the 'broken' state.

        and in order to safe guard against this, I will only draw the image if it has finished loading, if it exists,
        and this is not necessary but I could also add if it's naturalWidth is greater than 0
        */
        if (what_to_draw && what_to_draw.complete && what_to_draw.naturalWidth > 0) {
            ctx.drawImage(what_to_draw, x_pos_ribp, y_pos_ribp, my_pixels_width, my_pixels_height);
        } else {
            // prevents it from printing it out too much
            if (print_corrupted_image_alert < 1) {
                console.warn("ALERT!! This image is still loading, or it is broken (That means the image might NOT EXIST or the link is corrupted): ", what_to_draw.src);
                print_corrupted_image_alert += 1;
            }
        }
        /**Don't run the printMeOutSvgFileNumber function for to long, or else it will crash your computer
         */
        // printMeOutSvgFileNumber();
    }
    /** drawing / x_pos / y_pos / size / type, reference lines 29-38 or if that changes reference 
     * function called item_chosen specifcally for closet_section NOT shop_section
    */
   
   var shift_bibletar_x_over = -930;
   var shift_bibletar_y_over = 0;
   if (home_page == 4) {
    /** Because it is already being organized in show_results, I will use unchanged loop, instead
     * of drawing it based off of the organized loop, unchanged loop is consecutive numbers
     */
        shift_bibletar_y_over = -80 + (unchanged_loop * 110);
        shift_bibletar_x_over += results_shift_x;
        shift_bibletar_y_over += results_shift_y;
   } else if (home_page == 2) {
        // search mode
        shift_bibletar_x_over += 40;
        shift_bibletar_y_over = -80 + (index_loop * 110);
        shift_bibletar_y_over += 40;
   } else {
    // default
       shift_bibletar_y_over = -80 + (index_loop * 110);
   }

   if (home_page == 1) {
    shift_bibletar_x_over = -970;
    shift_bibletar_y_over = -5 + (index_loop * 130) + friends.scroll_y;
   } 
   
    resizeImageByPixels_and_draw(img_background_sources[index_loop], 980 + shift_bibletar_x_over, 100 + shift_bibletar_y_over, 300, 1);
    resizeImageByPixels_and_draw(img_face_sources[index_loop], 1067.5 + shift_bibletar_x_over, 145 + shift_bibletar_y_over, 175, 2);
    resizeImageByPixels_and_draw(img_shirt_sources[index_loop], 1077 + shift_bibletar_x_over, 300 + shift_bibletar_y_over, 100, 3);
    resizeImageByPixels_and_draw(img_eyes_sources[index_loop], 1115 + shift_bibletar_x_over, 200 + shift_bibletar_y_over, 20, 6);
    resizeImageByPixels_and_draw(img_eyebrows_sources[index_loop], 1114 + shift_bibletar_x_over, 187 + shift_bibletar_y_over, 12, 7);
    resizeImageByPixels_and_draw(img_mouths_sources[index_loop], 1139 + shift_bibletar_x_over, 260 + shift_bibletar_y_over, 17, 9);
    resizeImageByPixels_and_draw(img_noses_sources[index_loop], 1153 + shift_bibletar_x_over, 220 + shift_bibletar_y_over, 30, 8);
    resizeImageByPixels_and_draw(img_glasses_sources[index_loop], 1150 + shift_bibletar_x_over, 230 + shift_bibletar_y_over, 50, 4);
    resizeImageByPixels_and_draw(img_hair_sources[index_loop], 1097 + shift_bibletar_x_over, 135 + shift_bibletar_y_over, 44, 10);
    resizeImageByPixels_and_draw(img_hats_sources[index_loop], 1150 + shift_bibletar_x_over, 140 + shift_bibletar_y_over, 50, 5);



}

function draw_All_Players () {
    /** Draws all players, including your, robot players if there are any, and the people
     * you are versing
     */
    var y_bibletars_box_spacing = 110
    var y_baseline = 20;
    draw_game_grid();
    draw_points_as_bar_graph(y_bibletars_box_spacing, y_baseline + 7);
    
    results_shift_x = 0;
    results_shift_y = 0;

    var amount_of_players_to_show;
    if (my_game.num_of_people_in_room <= 1) {
        // versing robots
        amount_of_players_to_show = 4;
    } else {
        // versing real humans
        amount_of_players_to_show = my_game.num_of_people_in_room;
    }
    for (let i = 0; i < amount_of_players_to_show; i++) {

        // black shadow add
        ctx.shadowColor = "black";
        ctx.shadowBlur = 3;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;

        // ctx.fillStyle = 'rgb(0,0,0)';
        // ctx.fillRect(44, y_baseline - 3 + (i * y_bibletars_box_spacing), 302, 106);
        // back box
        var gradient = ctx.createLinearGradient(0, y_baseline - 2 + (i * y_bibletars_box_spacing), 0, y_baseline - 2 + (i * y_bibletars_box_spacing) + 104);
        gradient.addColorStop(0, 'rgba(223, 226, 228, 0.3)');     // Start color (0%)
        gradient.addColorStop(1, 'rgba(157, 147, 124, 0.3)');    // End color (100%)
        ctx.fillStyle = gradient;
        ctx.fillRect(45, y_baseline - 2 + (i * y_bibletars_box_spacing), 300, 104);
        
        // black shadow remove
        ctx.shadowColor = "white";
        ctx.shadowBlur = 0;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;

        
        
        // black shadow add
        ctx.shadowColor = "black";
        ctx.shadowBlur = 3;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;
        
        
        // set player's name & points
        var bolden_text = 6;
        for (let j = 0; j < bolden_text; j++) {
            ctx.font = "20px Arial";
            var players_name = my_name;
            players_name = my_game.everyones_names[i];
            ctx.fillStyle = 'rgb(255, 230, 0)';
            ctx.fillText(players_name, 173 + 5, y_baseline + 20 + (i * y_bibletars_box_spacing));
            ctx.font = "15px Arial";
            ctx.fillStyle = 'rgb(255, 255, 255)';
            ctx.fillText("Points: " + Math.round(my_game.everyones_points[i]), 173 + 3 + results_shift_x, y_baseline + 36 + (i * y_bibletars_box_spacing) + results_shift_y);
        }

        // black shadow remove
        ctx.shadowColor = "white";
        ctx.shadowBlur = 0;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;

       function loadCountryData() {
            img_countries = new Image();
           var players_country_svg = "./images/country_" + my_game.countries[i] + ".svg";
           img_countries.src = players_country_svg;
           return img_countries;
        }
        if(img_countries_sources_game[i] == null) {
            img_countries_sources_game[i] = loadCountryData();
        }

        // black shadow add
        ctx.shadowColor = "black";
        ctx.shadowBlur = 3;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;

        // draws countries
        ctx.drawImage(img_countries_sources_game[i], 175 + 5, y_baseline + 60 + 3 + (i * y_bibletars_box_spacing) + 5, 60, 30);

        // black shadow remove
        ctx.shadowColor = "white";
        ctx.shadowBlur = 0;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;


        // wrong display | black shadow add
        ctx.shadowColor = "black";
        ctx.shadowBlur = 3;
        ctx.shadowOffsetX = 2;
        ctx.shadowOffsetY = 2;
        var wrong_x_spacing = 25;
        for (let j = 0; j < my_game.questions_wrong[i]; j++) {
            ctx.drawImage(img_wrong, 175 + (j * wrong_x_spacing), y_baseline + 40 + 2 + (i * y_bibletars_box_spacing), 17, 17);
        }
        // black shadow remove
        ctx.shadowColor = "white";
        ctx.shadowBlur = 0;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;
        


        /**Draw everyone's bibletars on top of the box displays */
        draw_players_bibletars(i, 0);
    }




}

function kick_me_out_of_the_game () {
    /** Once I get kicked out, I become a spectator in the game */
    kicked_out = true;
}

var add_you_got_nothing_wrong = true;
var audience_already_clapped = false;

function broadcast_game_is_over (time_alloted_for_each_game) {
    reset_spamming_online_to_false();

    if(question_I_got_wrong.length == 0 && add_you_got_nothing_wrong == true) {
        questions_wrong_text.textContent += `Congrats! You got nothing wrong! Psalms 107:20 says, "He sent his word, and healed them, and delivered them from their destructions." `;
        // prevents it from adding it more than once
        add_you_got_nothing_wrong = false;
    }

    var game_time = (time_alloted_for_each_game - timer)

    /** I'll have the game is over pop up */
    
    // black shadow add
    ctx.shadowColor = "black";
    ctx.shadowBlur = 3;
    ctx.shadowOffsetX = 2;
    ctx.shadowOffsetY = 2;
    

    var end_game_message = "Time's Up, Game Over!!!";
    var end_game_message2 = "Give us a moment, scores are being finalized..."
    var egm_pos_y = 570;

    var bolden_text = 2;
    for (let i = 0; i < bolden_text; i++) {
        ctx.font = "90px Arial";
        ctx.fillStyle = 'rgb(255, 255, 255)';
        ctx.fillText(end_game_message, 100, egm_pos_y);
    
        ctx.font = "40px Arial";
        ctx.fillStyle = 'rgb(255, 255, 255)';
        ctx.fillText("Your results will soon be displayed on the next page", 100, egm_pos_y + 60);
    }
        
    // black shadow remove
    ctx.shadowColor = "white";
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;

    check_if_I_got_first_place();
    
    if (game_time < -5) {
        // must happen after makeA_Patch_Request_check_whether_to_clean_room function call has been done
        home_page = 4;
    }

    if (audience_already_clapped == false) {
        sound_race_finished_cheering.play();
        audience_already_clapped = true;
    }


}

const alertBox = document.getElementById('custom-alert')
const alertButton = document.getElementById('custom-alert-button');

window.alert = function(message) {
    const alertBox_Text = document.getElementById('alert-box-text');

    alertBox_Text.innerText = message;
    alertBox.style.display = 'flex';
    alertButton.style.fontSize = "12px";

}
alertButton.addEventListener("click", function() {
    alertBox.style.display = "none";
})



var show_accomplishment = true;
var bonus_money = 0;

function results_information() {

    var my_rank = 0;
    var my_place = "";

    for (let i = 1; i < my_game.online; i++) {
        if (my_game.everyones_points[0] > my_game.everyones_points[i]) {
            my_rank += 1;
        }
    }

    if (my_rank == 0) {
        my_place = "Last Place"
    }
    if (my_rank == 1) {
        my_place = "Third Place"
    }
    if (my_rank == 2) {
        my_place = "Second Place"
    }
    if (my_rank == 3) {
        my_place = "First Place"
    }


    // background layer for box
    ctx.fillStyle = 'rgb(0, 0, 0)';
    ctx.fillRect(495, 267, 402, 202);

    // boxed results | Supposed to kind of look like a blackboard | Or chalk board (green)
    var gradient = ctx.createLinearGradient(0, 268 + 40, 0, 268 + 200);
    gradient.addColorStop(0, 'rgb(24, 116, 13)');     // Start color (0%)
    gradient.addColorStop(0.5, 'rgb(14, 124, 6)');
    gradient.addColorStop(1, 'rgb(6, 110, 28)');    // End color (100%)
    ctx.fillStyle = gradient;
    ctx.fillRect(496, 268, 400, 200);

    var gradient = ctx.createLinearGradient(0, 268, 0, 268 + 40);
    gradient.addColorStop(0, 'rgb(143, 94, 8)');     // Start color (0%)
    gradient.addColorStop(0.5, 'rgb(194, 166, 6)');
    gradient.addColorStop(1, 'rgb(200, 151, 3)');   
    ctx.fillStyle = gradient;
    // ctx.fillStyle = 'rgb(14, 161, 246)';
    ctx.fillRect(496, 268, 400, 40);

    // black shadow add
    ctx.shadowColor = 'rgb(6, 6, 6)';
    ctx.shadowBlur = 1;
    ctx.shadowOffsetX = 1;
    ctx.shadowOffsetY = 1;
    
    ctx.font = "30px Arial";
    ctx.fillStyle = 'rgb(255, 255, 255)';
    ctx.fillText("ME: ", 520, 300);

    // black shadow remove
    ctx.shadowColor = "white";
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;

    // white shadow add
    ctx.shadowColor = 'rgb(255, 255, 255)';
    ctx.shadowBlur = 1;
    ctx.shadowOffsetX = 0.5;
    ctx.shadowOffsetY = 0.5;

    var shift_y_results = 10;
    ctx.font = "25px Arial"
    ctx.fillStyle = 'rgb(255, 255, 255)';
    ctx.fillText(my_place, 520, 330 + shift_y_results);
    ctx.fillText("Level: " + level, 520, 360 + shift_y_results);
    ctx.fillText("My Score: " + my_game.everyones_points[0], 520, 390 + shift_y_results);
    ctx.fillText("My Highscore: " + my_highscores[level - 1], 520, 420 + shift_y_results);
    
    // white shadow remove
    ctx.shadowColor = "white";
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;

}

// variables need global scope
var results_shift_x = 0;
var results_shift_y = 0;

// accessible in global scope
var global_scope_players_places_organized = [0, 0, 0, 0];

function show_results() {
    /**Shows who won and places, questions I got wrong, as well as gives me the option to play
     * again or go back to the main page in the play section of Bible.io
     */

    
    


    var players_places_organized = [];
    var all_p_points_recreated = [];

    function order_players_indexes_from_highest_points_to_lowest_points () {
        // first of all, add all the data
        for (let i = 0; i < my_game.online; i++) {
            players_places_organized.push(i);
            all_p_points_recreated.push(my_game.everyones_points[i]);
        }
    
        // use selection sort to organize the data
        var temp_place = 0;
        var temp_p_recreated = 0;
        for (let i = 0; i < my_game.online; i++) {
            for (let j = i+1; j < my_game.online; j++) {
                if (all_p_points_recreated[i] < all_p_points_recreated[j]) {
                    // swap
                    temp_p_recreated = all_p_points_recreated[i];
                    all_p_points_recreated[i] = all_p_points_recreated[j];
                    all_p_points_recreated[j] = temp_p_recreated;
                    
                    temp_place = players_places_organized[i];
                    players_places_organized[i] = players_places_organized[j];
                    players_places_organized[j] = temp_place;
                }
            }
        }


        for (let i = 0; i < global_scope_players_places_organized.length; i++) {
            // accessible globally in our program
            global_scope_players_places_organized[i] = players_places_organized[i];
        }
    }


    order_players_indexes_from_highest_points_to_lowest_points();


    var y_bibletars_box_spacing = 110
    var y_baseline = 20;

    results_shift_x = 70;
    results_shift_y = 70;

    var amount_of_players_to_show;
    if (my_game.num_of_people_in_room <= 1) {
        // versing robots
        amount_of_players_to_show = 4;
    } else {
        // versing real humans
        amount_of_players_to_show = my_game.num_of_people_in_room;
    }
    for (let i = 0; i < amount_of_players_to_show; i++) {
        ctx.fillStyle = 'rgb(0,0,0)';
        ctx.fillRect(44 + results_shift_x, y_baseline - 3 + (i * y_bibletars_box_spacing) + results_shift_y, 302, 106);
        // back box
        var gradient = ctx.createLinearGradient(0, y_baseline - 2 + (i * y_bibletars_box_spacing) + results_shift_y, 0, y_baseline - 2 + (i * y_bibletars_box_spacing) + results_shift_y + 104);
        gradient.addColorStop(0, 'rgb(223, 226, 228)');     // Start color (0%)
        gradient.addColorStop(1, 'rgb(157, 147, 124)');    // End color (100%)
        ctx.fillStyle = gradient;
        ctx.fillRect(45 + results_shift_x, y_baseline - 2 + (i * y_bibletars_box_spacing) + results_shift_y, 300, 104);

        // bibletar box placeholder
        // ctx.fillStyle = 'rgb(66, 66, 66)';
        // ctx.fillRect(50 + results_shift_x, y_baseline + (i * y_bibletars_box_spacing) + results_shift_y, 100, 100);

        ctx.font = "20px Arial";
        ctx.fillStyle = 'rgb(8, 8, 8)';

        // set player's name
        var players_name = my_name;
        players_name = my_game.everyones_names[players_places_organized[i]];

        ctx.fillText(players_name, 173 + 5 + results_shift_x, y_baseline + 20 + (i * y_bibletars_box_spacing) + results_shift_y);
        ctx.font = "15px Arial";
        ctx.fillText("Points: " + Math.round(my_game.everyones_points[players_places_organized[i]]), 173 + 3 + results_shift_x, y_baseline + 36 + (i * y_bibletars_box_spacing) + results_shift_y);

       function loadCountryData() {
            img_countries = new Image();
           var players_country_svg = "./images/country_" + my_game.countries[i] + ".svg";
           img_countries.src = players_country_svg;
           return img_countries;
        }
        if(img_countries_sources_game[i] == null) {
            img_countries_sources_game[i] = loadCountryData();
        }

        // black shadow add
        ctx.shadowColor = "black";
        ctx.shadowBlur = 3;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;

        ctx.drawImage(img_countries_sources_game[players_places_organized[i]], 175 + 5 + results_shift_x, y_baseline + 60 + 6 + (i * y_bibletars_box_spacing) + results_shift_y, 60, 30);

        // black shadow remove
        ctx.shadowColor = "white";
        ctx.shadowBlur = 0;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;

        // wrong display | black shadow add
        ctx.shadowColor = "black";
        ctx.shadowBlur = 3;
        ctx.shadowOffsetX = 2;
        ctx.shadowOffsetY = 2;
        var wrong_x_spacing = 25;
        for (let j = 0; j < my_game.questions_wrong[players_places_organized[i]]; j++) {
            ctx.drawImage(img_wrong, 175 + (j * wrong_x_spacing) + results_shift_x, y_baseline + 40 + 2 + (i * y_bibletars_box_spacing) + results_shift_y, 17, 17);
        }
        // black shadow remove
        ctx.shadowColor = "white";
        ctx.shadowBlur = 0;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;

        
        
        /**Draw everyone's bibletars on top of the box displays */
        draw_players_bibletars(players_places_organized[i], i);



        // write places left of bibletar displays
        var possible_places = ["1st", "2nd", "3rd", "4th"];
        // boxes rank black back layer
        ctx.fillStyle = 'rgb(0, 0, 0)';
        ctx.fillRect(7, 87 + (i* y_bibletars_box_spacing), 106, 106);
        var gradient2 = ctx.createLinearGradient(0, 90 + (i*y_bibletars_box_spacing), 0,  100 + 90 + (i * y_bibletars_box_spacing));
        gradient2.addColorStop(0, 'rgb(255, 255, 255)');     // Start color (0%)
        gradient2.addColorStop(1, 'rgb(110, 209, 255)');    // End color (100%)
        ctx.fillStyle = gradient2;
        ctx.fillRect(10, 90 + (i * y_bibletars_box_spacing), 100, 100);



        // black shadow add
        ctx.shadowColor = "black";
        ctx.shadowBlur = 3;
        ctx.shadowOffsetX = 2;
        ctx.shadowOffsetY = 2;
        
        
        // text
        ctx.font = "50px Arial";
        // if (i == 0) {
        //     // 1st place
        //     ctx.fillStyle = 'rgb(9, 124, 5)';
        //     ctx.strokeStyle = 'rgb(9, 124, 5)';
        // } else if (i == 1) {
        //     // 2nd place
        //     ctx.fillStyle = 'rgb(229, 255, 0)';
        //     ctx.strokeStyle = 'rgb(229, 255, 0)';
        // } else if (i == 2) {
        //     // 3rd place
        //     ctx.fillStyle = 'rgb(255, 145, 0)';
        //     ctx.strokeStyle = 'rgb(255, 145, 0)';
        // } else {
        //     // 4th place
        //     ctx.fillStyle = 'rgb(255, 0, 0)';
        //     ctx.strokeStyle = 'rgb(255, 0, 0)';
        // }
        const places_text_color = 'rgb(255, 196, 0)';
        ctx.fillStyle = places_text_color;
        ctx.strokeStyle = places_text_color;

        var bolden_text = 3;
        for (let j = 0; j < bolden_text; j++) {
            ctx.strokeText(possible_places[i], 15, 150 + (i * y_bibletars_box_spacing));
            ctx.fillText(possible_places[i], 15, 150 + (i * y_bibletars_box_spacing));
        }

        // Top box heading display for results
        ctx.fillStyle = 'rgba(0, 82, 154, 0.9)';
        ctx.fillRect(10, 10, 900, 60);

        // white back overlay
        ctx.fillStyle = 'rgb(255, 255, 255)';
        ctx.fillRect(380, 15, 500, 50);

        ctx.font = "50px Arial";
        ctx.fillStyle = 'rgb(255, 225, 0)';
        ctx.fillText("Game Results: ", 30, 55);

        
        // black shadow remove
        ctx.shadowColor = "white";
        ctx.shadowBlur = 0;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;
        
        ctx.font = "40px Arial";
        ctx.fillStyle = 'rgb(0, 0, 0)';
        ctx.fillText("Level: " + level, 400, 50);
        ctx.fillText("|  Highscore: " + my_highscores[level - 1], 550, 52);
        
    }
    
    
    // bottom horizontal border for show results
    ctx.fillStyle = 'rgb(255, 255, 255)';
    ctx.fillRect(0, 686, canvas.width, 4);
    var gradient3 = ctx.createLinearGradient(0, 690, 0, canvas.height);
    gradient3.addColorStop(0, 'rgba(255, 255, 255, 0.3)');     // Start color (0%)
    gradient3.addColorStop(1, 'rgba(113, 220, 255, 0.3)');    // End color (100%)
    ctx.fillStyle = gradient3;
    ctx.fillRect(0, 690, canvas.width, canvas.height);

    /** Accomplishment display */
    ctx.font = "20px Arial";
    ctx.fillStyle = 'rgb(0,0,0)';

    if (i_got_first_place == true && show_accomplishment == true) {
        alert("Congrats, you got 1st place and you earned a bonus of $" + bonus_money + " dollars");
        show_accomplishment = false;
        // ctx.fillText("Congrats, you got 1st place and you earned a bonus of $ " + bonus_money + " dollars", 212, 602);
    }

    const date = new Date();
    const year = date.getFullYear();

    var corporation_text_y_pos = 670;
    if ((canvas.height - 20) < 705) {
        // nothing
    } else {
        corporation_text_y_pos = (canvas.height - 20);
    }

    ctx.font = "15px Arial";
    ctx.fillStyle = 'rgb(0, 0, 0)';
    ctx.fillText(year + " Bibleio | Bible.io Corporation", 1050, corporation_text_y_pos);

    // results_information();
}


function check_if_answer_is_correct(my_answer_html) {
    if (my_answer_html == correct_answer) {
        this_game_points += 1;
    } else {
        /**Push questions into array, I don't think I need to JSON.stringify it because
         * it is already text and should be a string. But once home_page = 4, which means the game is
         * over I'll be able to display the questions the player got wrong and they
         * can go figure the answers themselves, this forces users to go study the Bible
         * instead of me just giving the answers straight up to them
        */
       question_I_got_wrong.push(question.textContent);
       questions_wrong_text.textContent += (question_I_got_wrong.length + ". " + question.innerText);
       // double spaced between each questions that is wrong
       questions_wrong_text.textContent += "  \n\n";
       my_game.questions_wrong[0] += 1;
       if (my_game.questions_wrong[0] >= 5) {
           kick_me_out_of_the_game();

           // play incorrect sound
            sound_game_over.play();

        } else {
            /* pause sound and reset it to the start (sometimes a previous one is still in session),
            so I have to pause it in order for sound.play to play it again */
            sound.pause();
            sound.currentTime = 0;
            // play incorrect sound
            sound.play();
        }

    }
}


function questions_background() {
    var gradient = ctx.createLinearGradient(0, height_of_grid_background, 0, canvas.height);
    if (kicked_out == true && game_finished == false) {
        // gradient.addColorStop(0, 'rgba(255, 5, 5, 0.99)');     // Start color (0%)
        // gradient.addColorStop(1, 'rgba(151, 4, 4, 0.99)');    // End color (100%)
    }  else {
        // gradient.addColorStop(0, 'rgba(5, 193, 255, 0.5)');     // Start color (0%)
        // gradient.addColorStop(1, 'rgba(4, 90, 151, 0.5)');    // End color (100%)
    }
    // slightly transparent
    gradient.addColorStop(0, 'rgba(5, 193, 255, 0.3)');     // Start color (0%)
    gradient.addColorStop(1, 'rgba(4, 90, 151, 0.3)');    // End color (100%)
    ctx.fillStyle = gradient;
    // ctx.fillStyle = 'rgb(72, 99, 108)';
    ctx.fillRect(0, height_of_grid_background, canvas.width, canvas.height)
}

function tell_players_to_get_ready () {
    const get_ready_message = ["On your marks", "Get set", "GO!!"];
    const get_ready_message_x = 100;
    const get_ready_message_y = 600;
    const get_ready_message_color = 'rgb(255, 255, 255)';

    // black shadow add
    ctx.shadowColor = "black";
    ctx.shadowBlur = 3;
    ctx.shadowOffsetX = 2;
    ctx.shadowOffsetY = 2;

    // timer starts as -3 at the start so I add three to it here
    const adjust_apparent_timer_time = (timer + 3);

    ctx.font = "130px Arial"
    ctx.strokeStyle = get_ready_message_color;
    ctx.strokeText(get_ready_message[adjust_apparent_timer_time], get_ready_message_x, get_ready_message_y);
    ctx.fillStyle = get_ready_message_color;
    ctx.fillText(get_ready_message[adjust_apparent_timer_time], get_ready_message_x, get_ready_message_y);


    function stop_searching_mode_sound () {
        /* sometimes the searching mode sound plays the first second into the game, so I stop it before
        I play the first sound for on your marks */
        sound_search_mode.pause();
        sound_search_mode.currentTime = 0;
    }
    if (adjust_apparent_timer_time == 0) {
        stop_searching_mode_sound();

        sound_on_your_marks.play();
    }
    if (adjust_apparent_timer_time == 1) {
        sound_get_set.play();
    }
    if (adjust_apparent_timer_time == 2) {
        sound_go.play();
    }
    
    // black shadow remove
    ctx.shadowColor = "white";
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;

}

function spectatorMode() {
    question.innerText = ``;
    answer1.innerText = ``;
    answer2.innerText = ``;
    answer3.innerText = ``;
    answer4.innerText = ``;

    const kicked_out_messages = ['5 questions WRONG.', '5 questions WRONG..', '5 questions WRONG...', 'Spectating Race.', 'Spectating Race..', 'Spectating Race...']
    var kicked_out_message_1 = kicked_out_messages[(Math.abs(timer)) % kicked_out_messages.length];
    // var kicked_out_message_2 = "You have been kicked out of the RACE, you are now a SPECTATOR";
    const kicked_out_message_x = 100;
    const kicked_out_message_y = 580;
    const kicked_out_message_color = 'rgb(255, 0, 0)';

    // black shadow add
    ctx.shadowColor = "black";
    ctx.shadowBlur = 3;
    ctx.shadowOffsetX = 2;
    ctx.shadowOffsetY = 2;

    ctx.font = "110px Arial"
    ctx.strokeStyle = kicked_out_message_color;
    ctx.strokeText(kicked_out_message_1, kicked_out_message_x, kicked_out_message_y);
    ctx.fillStyle = kicked_out_message_color;
    ctx.fillText(kicked_out_message_1, kicked_out_message_x, kicked_out_message_y);
    ctx.strokeStyle = kicked_out_message_color;
    // ctx.strokeText(kicked_out_message_2, kicked_out_message_x, kicked_out_message_y + 50);
    // ctx.fillText(kicked_out_message_2, kicked_out_message_x, kicked_out_message_y + 50);
    
    // black shadow remove
    ctx.shadowColor = "white";
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;
    
}

function questions_Display() {


    // black shadow add
    ctx.shadowColor = "black";
    ctx.shadowBlur = 3;
    ctx.shadowOffsetX = 2;
    ctx.shadowOffsetY = 2;

    ctx.font = "20px Arial";
    ctx.fillStyle = 'rgb(255, 255, 255)';
    ctx.fillText("Your Points: " + this_game_points, 1273, 663);

    ctx.font = "18px Arial";
    ctx.fillStyle = 'rgb(255, 255, 255)';
    var click_or_type_message_y_pos = 696;
    if ((canvas.height - 20) < click_or_type_message_y_pos) {
        // nothing
    } else {
        click_or_type_message_y_pos = (canvas.height - 20);
    }
    ctx.fillText("Click or Enter via keyboard", 1220, click_or_type_message_y_pos);

    // black shadow remove
    ctx.shadowColor = "white";
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;

    function write_text_vertically(x, y) {
        // save the current state of the canvas context
        ctx.save();
        // moves the origin (0,0) to the (x,y)
        ctx.translate(x, y);
        // rotates text -90 degrees
        ctx.rotate((-90 * Math.PI) / 180);
        ctx.font = "16px Arial";
        ctx.fillStyle = 'rgb(0, 0, 0)';
        ctx.strokeStyle = 'rgba(0, 0, 0, 0.3)';
        const live_message = "Fullscreen mode recommended";
        
        // black shadow add
        ctx.shadowColor = "white";
        ctx.shadowBlur = 4;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;
        
        var bolden_text = 6;
        for (let i = 0; i < bolden_text; i++) {
            // draws the rectangle centered on the new (0,0) origin
            ctx.fillText(live_message, 0, 0);
            ctx.strokeText(live_message, 0, 0);
        }
        // 5. Restore the context to its original state so future drawings aren't rotated
        ctx.restore();

        // black shadow remove
        ctx.shadowColor = "white";
        ctx.shadowBlur = 0;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;
    }
    write_text_vertically(1523, 710);
    



    // Default, DON'T TOUCH!!!
    answer1.innerText = `Answer 1: `;
    answer2.innerText = `Answer 2: `;
    answer3.innerText = `Answer 3: `;
    answer4.innerText = `Answer 4: `;

    // Questions
    if (level == 1) {
        level_1_Questions();
    } else if (level == 2) {
        level_2_Questions();
    } else if (level == 3) {
        level_3_Questions();
    } else if (level == 4) {
        level_4_Questions();
    }

}

function choose_Random_Question () {
    /** Choose a random question from our database */

    // Return a random integer between 1 and 10 (both included): Math.floor(Math.random() * 10) + 1;

    const amount_of_question_in_level_1 = 63;
    const amount_of_question_in_level_2 = 121;
    const amount_of_question_in_level_3 = 59;
    const amount_of_question_in_level_4 = 54;


    if (level == 1) {
        randomQuestion = Math.floor(Math.random() * amount_of_question_in_level_1) + 1;
    } else if (level == 2) {
        randomQuestion = Math.floor(Math.random() * amount_of_question_in_level_2) + 1;
    } else if (level == 3) {
        randomQuestion = Math.floor(Math.random() * amount_of_question_in_level_3) + 1;
    } else if (level == 4) {
        randomQuestion = Math.floor(Math.random() * amount_of_question_in_level_4) + 1;
    }
}

function level_1_Questions () {
    /**Composed of basic bible questions */
    if (randomQuestion == 1) {
        question.innerText = `What was the name of Jesus' mother? `;
        answer1.innerText += `Mary `;
        answer2.innerText += `Ruth `;
        answer3.innerText += `Delilah `;
        answer4.innerText += `Jezebel `;
        correct_answer = 1;
    }
    if (randomQuestion == 2) {
        question.innerText = `Who was the first man on Earth? `;
        answer1.innerText += `Jesus `;
        answer2.innerText += `Methuselah `;
        answer3.innerText += `Enoch `;
        answer4.innerText += `Adam `;
        correct_answer = 4;
    }
    if (randomQuestion == 3) {
        question.innerText = `Who was the first woman on Earth? `;
        answer1.innerText += `Isabelle `;
        answer2.innerText += `Naomi `;
        answer3.innerText += `Eve `;
        answer4.innerText += `Deborah `;
        correct_answer = 3;
    }
    if (randomQuestion == 4) {
        question.innerText = `Who betrayed Jesus? `;
        answer1.innerText += `Peter `;
        answer2.innerText += `Judas `;
        answer3.innerText += `John `;
        answer4.innerText += `The Pharisees `;
        correct_answer = 2;
    }
    if (randomQuestion == 5) {
        question.innerText = `How many years old was Moses when he died? `;
        answer1.innerText += `100 `;
        answer2.innerText += `110 `;
        answer3.innerText += `120 `;
        answer4.innerText += `130 `;
        correct_answer = 3;
    }
    if (randomQuestion == 6) {
        question.innerText = `How many days did it take God to create the heavens and the earth? `;
        answer1.innerText += `5 days `;
        answer2.innerText += `6 days `;
        answer3.innerText += `7 days `;
        answer4.innerText += `8 days `;
        correct_answer = 2;
    }
    if (randomQuestion == 7) {
        question.innerText = `How many disciples did Jesus have? `;
        answer1.innerText += `12  `;
        answer2.innerText += `20  `;
        answer3.innerText += `100 `;
        answer4.innerText += `144 `;
        correct_answer = 1;
    }
    if (randomQuestion == 8) {
        question.innerText = `What was the name of Elisha's master? `;
        answer1.innerText += `Ahab  `;
        answer2.innerText += `Balaam  `;
        answer3.innerText += `Elijah `;
        answer4.innerText += `Gehazi `;
        correct_answer = 3;
    }
    if (randomQuestion == 9) {
        question.innerText = `What was the name of Abraham's father? `;
        answer1.innerText += `Yonatan  `;
        answer2.innerText += `Terah  `;
        answer3.innerText += `Isaac `;
        answer4.innerText += `Melchizedek `;
        correct_answer = 2;
    }
    if (randomQuestion == 10) {
        question.innerText = `What was the name of Abraham's son? `;
        answer1.innerText += `Isaac  `;
        answer2.innerText += `Jacob  `;
        answer3.innerText += `Joseph `;
        answer4.innerText += `Samson `;
        correct_answer = 1;
    }
    if (randomQuestion == 11) {
        question.innerText = `When Cain and Abel came to make sacrifices to God, whose sacrifice did God accept? `;
        answer1.innerText += `Cain  `;
        answer2.innerText += `Abel  `;
        answer3.innerText += `Both of them `;
        answer4.innerText += `None of them `;
        correct_answer = 2;
    }
    if (randomQuestion == 12) {
        question.innerText = `On which day did Jesus rise from the dead? `;
        answer1.innerText += `The first day  `;
        answer2.innerText += `The second day  `;
        answer3.innerText += `The third day `;
        answer4.innerText += `He never rose from the dead `;
        correct_answer = 3;
    }
    if (randomQuestion == 13) {
        question.innerText = `At what age did prophet Elijah die? `;
        answer1.innerText += `70 years old  `;
        answer2.innerText += `96 years old  `;
        answer3.innerText += `101 years old `;
        answer4.innerText += `He never died `;
        correct_answer = 4;
    }
    if (randomQuestion == 14) {
        question.innerText = `What's the last book in the Bible? `;
        answer1.innerText += `Revelation  `;
        answer2.innerText += `Jude `;
        answer3.innerText += `3rd John `;
        answer4.innerText += `2 Peter `;
        correct_answer = 1;
    }
    if (randomQuestion == 15) {
        question.innerText = `Who was the first person to see Jesus after his resurrection? `;
        answer1.innerText += `James  `;
        answer2.innerText += `Peter `;
        answer3.innerText += `John `;
        answer4.innerText += `Mary `;
        correct_answer = 4;
    }
    if (randomQuestion == 16) {
        question.innerText = `How many women in the Bible are named Mary? `;
        answer1.innerText += `Only 1  `;
        answer2.innerText += `2 women `;
        answer3.innerText += `3 women `;
        answer4.innerText += `at least 4 women `;
        correct_answer = 4;
    }
    if (randomQuestion == 17) {
        question.innerText = `Why did Jesus Christ die on the cross? `;
        answer1.innerText += `To save us from sin  `;
        answer2.innerText += `To help us get rich `;
        answer3.innerText += `To save the Israelites from the Romans `;
        answer4.innerText += `Because he was a criminal `;
        correct_answer = 1;
    }
    if (randomQuestion == 18) {
        question.innerText = `How many children did Isaac have? `;
        answer1.innerText += `one child `;
        answer2.innerText += `two children `;
        answer3.innerText += `three children `;
        answer4.innerText += `four children `;
        correct_answer = 2;
    }
    if (randomQuestion == 19) {
        question.innerText = `In the garden of Eden, who was the first person to eat the forbidden fruit? `;
        answer1.innerText += `Adam `;
        answer2.innerText += `Eve `;
        answer3.innerText += `The Serpent `;
        answer4.innerText += `Cain `;
        correct_answer = 2;
    }
    if (randomQuestion == 20) {
        question.innerText = `Who was the first King of Israel? `;
        answer1.innerText += `Saul `;
        answer2.innerText += `David `;
        answer3.innerText += `Solomon `;
        answer4.innerText += `Rehoboam `;
        correct_answer = 1;
    }
    if (randomQuestion == 21) {
        question.innerText = `Who betrayed Samson? `;
        answer1.innerText += `Manoah `;
        answer2.innerText += `His mother `;
        answer3.innerText += `Delilah `;
        answer4.innerText += `The woman of Timnath `;
        correct_answer = 3;
    }
    if (randomQuestion == 22) {
        question.innerText = `Who is arguably the strongest man in the Bible? `;
        answer1.innerText += `Goliath `;
        answer2.innerText += `Samson `;
        answer3.innerText += `Benaiah `;
        answer4.innerText += `Shammah `;
        correct_answer = 2;
    }
    if (randomQuestion == 23) {
        question.innerText = `How old was Jesus when he started his ministry? `;
        answer1.innerText += `12 years old `;
        answer2.innerText += `29 years old `;
        answer3.innerText += `30 years old `;
        answer4.innerText += `33 years old `;
        correct_answer = 3;
    }
    if (randomQuestion == 24) {
        question.innerText = `Who said this: "I am the voice of one crying in the wilderness. Prepare ye the way of the Lord, make his paths straight `;
        answer1.innerText += `John the Baptist" `;
        answer2.innerText += `Jeremiah `;
        answer3.innerText += `Elisha `;
        answer4.innerText += `Nathan `;
        correct_answer = 1;
    }
    if (randomQuestion == 25) {
        question.innerText = `After Saul encountered Jesus, what was his named changed to? `;
        answer1.innerText += `His name was not changed" `;
        answer2.innerText += `Paul `;
        answer3.innerText += `John `;
        answer4.innerText += `Timothy `;
        correct_answer = 2;
    }
    if (randomQuestion == 26) {
        question.innerText = `What is the mark of the Beast? `;
        answer1.innerText += `It is UNKNOWN" `;
        answer2.innerText += `777 `;
        answer3.innerText += `312 `;
        answer4.innerText += `666 `;
        correct_answer = 4;
    }
    if (randomQuestion == 27) {
        question.innerText = `Who was Nicodemus? `;
        answer1.innerText += `A teacher of the law `;
        answer2.innerText += `A lunatic `;
        answer3.innerText += `A blind man `;
        answer4.innerText += `One of Jesus' 12 disciples `;
        correct_answer = 1;
    }
    if (randomQuestion == 28) {
        question.innerText = `How many days was Jonah in the belly of the big fish for? `;
        answer1.innerText += `1 days `;
        answer2.innerText += `2 days `;
        answer3.innerText += `3 days `;
        answer4.innerText += `He was never in the belly of a fish `;
        correct_answer = 3;
    }
    if (randomQuestion == 29) {
        question.innerText = `Out of these 4 men, who was not a disciple of Jesus Christ? `;
        answer1.innerText += `Didymus `;
        answer2.innerText += `Thaddeus `;
        answer3.innerText += `Bartholomew `;
        answer4.innerText += `Stephen `;
        correct_answer = 4;
    }
     if (randomQuestion == 30) {
        question.innerText = `Who was Moses' successor?  `;
        answer1.innerText += `Joshua `;
        answer2.innerText += `Caleb `;
        answer3.innerText += `Eleazar `;
        answer4.innerText += `Aaron `;
        correct_answer = 1;
    }
    if (randomQuestion == 31) {
        question.innerText = `What was the name of King Ahab's wife?  `;
        answer1.innerText += `Berenice `;
        answer2.innerText += `Athaliah `;
        answer3.innerText += `Jezebel `;
        answer4.innerText += `Huldah `;
        correct_answer = 3;
    }
    if (randomQuestion == 32) {
        question.innerText = `What was the name of King David's father?  `;
        answer1.innerText += `Barzillai `;
        answer2.innerText += `Bezalel `;
        answer3.innerText += `Obed `;
        answer4.innerText += `Jesse `;
        correct_answer = 4;
    }
    if (randomQuestion == 33) {
        question.innerText = `What was name of King David's oldest brother?  `;
        answer1.innerText += `Shammah `;
        answer2.innerText += `Eliab `;
        answer3.innerText += `Abinadab `;
        answer4.innerText += `Shimeah `;
        correct_answer = 2;
    }
    if (randomQuestion == 34) {
        question.innerText = `Which man built the ark?  `;
        answer1.innerText += `Noah `;
        answer2.innerText += `Jonah `;
        answer3.innerText += `Cainan `;
        answer4.innerText += `Enoch `;
        correct_answer = 1;
    }
    if (randomQuestion == 35) {
        question.innerText = `Which man saved Israel from the hand of the Midianites?  `;
        answer1.innerText += `Samson `;
        answer2.innerText += `Gideon `;
        answer3.innerText += `Othniel `;
        answer4.innerText += `Joshua `;
        correct_answer = 2;
    }
    if (randomQuestion == 36) {
        question.innerText = `Who fought the battle of Jericho?  `;
        answer1.innerText += `Barak `;
        answer2.innerText += `Samson `;
        answer3.innerText += `Joshua `;
        answer4.innerText += `Gideon `;
        correct_answer = 3;
    }
    if (randomQuestion == 37) {
        question.innerText = `When is Jesus Christ coming back?   `;
        answer1.innerText += `in the year 2050 `;
        answer2.innerText += `in the year 2072 `;
        answer3.innerText += `in the year 2100 `;
        answer4.innerText += `Nobody knows `;
        correct_answer = 4;
    }
    if (randomQuestion == 38) {
        question.innerText = `How many animals died in Noah's flood?  `;
        answer1.innerText += `No animals died `;
        answer2.innerText += `Some of the animals died`;
        answer3.innerText += `Most of the animals died  `;
        answer4.innerText += `All of the animals died `;
        correct_answer = 3;
    } 
    if (randomQuestion == 39) {
        question.innerText = `What's the last word in the Bible?  `;
        answer1.innerText += `Yeshua `;
        answer2.innerText += `Amen `;
        answer3.innerText += `Come!  `;
        answer4.innerText += `Omega `;
        correct_answer = 2;
    }  
    if (randomQuestion == 40) {
        question.innerText = `What do we call the angels who rebelled against God?  `;
        answer1.innerText += `Demons `;
        answer2.innerText += `Nephilim `;
        answer3.innerText += `Goblins!  `;
        answer4.innerText += `Ghosts `;
        correct_answer = 1;
    }  
    if (randomQuestion == 41) {
        question.innerText = `God put his rainbow up in the sky, but what does it mean?  `;
        answer1.innerText += `to remind us that the leprechaun's gold will be there `;
        answer2.innerText += `his promise to never destroy the Earth again with a flood `;
        answer3.innerText += `a time to celebrate the creation of the world!  `;
        answer4.innerText += `a time for immense resting and peace `;
        correct_answer = 2;
    }  
    if (randomQuestion == 42) {
        question.innerText = `During Abraham's life, when there was a famine in the land, to which country did he go down to?  `;
        answer1.innerText += `Moab `;
        answer2.innerText += `Egypt `;
        answer3.innerText += `Ur of the Chaldeans  `;
        answer4.innerText += `Israel `;
        correct_answer = 2;
    }  
    if (randomQuestion == 43) {
        question.innerText = `What did Ahraham fear would happen to him if he went down to Egypt?  `;
        answer1.innerText += `the Egyptians would kill him `;
        answer2.innerText += `the famine would be there too `;
        answer3.innerText += `he would lose his first born son  `;
        answer4.innerText += `he wouldn't be able to make good investments `;
        correct_answer = 1;
    }  
    if (randomQuestion == 44) {
        question.innerText = `During Abraham's lifetime, why did God plague Pharoah's house?  `;
        answer1.innerText += `Pharoah has disregarded Jehovah's laws `;
        answer2.innerText += `Pharoah refused to let the Israelites go `;
        answer3.innerText += `because Pharoah took Abraham's wife  `;
        answer4.innerText += `Pharoah pronounced a curse upon Abraham `;
        correct_answer = 3;
    }
    if (randomQuestion == 45) {
        question.innerText = `Abraham was rich in...   `;
        answer1.innerText += `cattle, olives, and vineyards `;
        answer2.innerText += `sheep, camels, and bronze `;
        answer3.innerText += `wool, silk, and linen  `;
        answer4.innerText += `cattle, silver, and gold `;
        correct_answer = 4;
    }
    if (randomQuestion == 46) {
        question.innerText = `How many plagues did God plague Egypt with?   `;
        answer1.innerText += `three `;
        answer2.innerText += `six `;
        answer3.innerText += `ten  `;
        answer4.innerText += `thirteen `;
        correct_answer = 3;
    }
    if (randomQuestion == 47) {
        question.innerText = `What did God make man out of?   `;
        answer1.innerText += `dust `;
        answer2.innerText += `meat `;
        answer3.innerText += `heavenly material  `;
        answer4.innerText += `water `;
        correct_answer = 1;
    }  
    if (randomQuestion == 48) {
        question.innerText = `Which woman followed Barak to war?   `;
        answer1.innerText += `Yael `;
        answer2.innerText += `Hadassah `;
        answer3.innerText += `Deborah  `;
        answer4.innerText += `No woman went to war with Barak `;
        correct_answer = 3;
    }
    if (randomQuestion == 49) {
        question.innerText = `Which animal did the Bible say was the slyest?   `;
        answer1.innerText += `The fox `;
        answer2.innerText += `The baboon `;
        answer3.innerText += `The serpent  `;
        answer4.innerText += `The weasel `;
        correct_answer = 3;
    }
    if (randomQuestion == 50) {
        question.innerText = `What punishment did God give the serpent for deceiving Adam and Eve?   `;
        answer1.innerText += `It lost it's ability to talk `;
        answer2.innerText += `Crawling on it's belly and eating dust `;
        answer3.innerText += `Loss of hearing  `;
        answer4.innerText += `Blindness `;
        correct_answer = 2;
    }
    if (randomQuestion == 51) {
        question.innerText = `What punishment did God give Eve for eating of the forbidden fruit?   `;
        answer1.innerText += `Pain in child birth `;
        answer2.innerText += `tilling the ground `;
        answer3.innerText += `eating potatoes  `;
        answer4.innerText += `hard labor in the garden `;
        correct_answer = 1;
    }
    if (randomQuestion == 52) {
        question.innerText = `What punishment did God give Adam for eating of the forbidden fruit?   `;
        answer1.innerText += `Pain in child birth `;
        answer2.innerText += `tilling the ground `;
        answer3.innerText += `eating potatoes  `;
        answer4.innerText += `hard labor in the garden `;
        correct_answer = 2;
    }
    if (randomQuestion == 53) {
        question.innerText = `Who did Adam blame when God confronted him after eating the forbidden fruit?   `;
        answer1.innerText += `himself `;
        answer2.innerText += `Eve `;
        answer3.innerText += `the serpent  `;
        answer4.innerText += `God `;
        correct_answer = 2;
    }
    if (randomQuestion == 54) {
        question.innerText = `Who did Eve blame when God confronted her after eating the forbidden fruit?   `;
        answer1.innerText += `herself `;
        answer2.innerText += `Adam`;
        answer3.innerText += `the serpent  `;
        answer4.innerText += `God `;
        correct_answer = 3;
    }
    if (randomQuestion == 55) {
        question.innerText = `Who did the serpent blame when God confronted him for his deception?   `;
        answer1.innerText += `Adam `;
        answer2.innerText += `Eve `;
        answer3.innerText += `God  `;
        answer4.innerText += `He never got a chance to talk `;
        correct_answer = 4;
    }
    if (randomQuestion == 56) {
        question.innerText = `Cain built a city, but which of his sons did he name it after?   `;
        answer1.innerText += `Enoch `;
        answer2.innerText += `Irad `;
        answer3.innerText += `Eden  `;
        answer4.innerText += `Cain never built a city `;
        correct_answer = 1;
    }
    if (randomQuestion == 57) {
        question.innerText = `If Cain was killed, he would be avenged ___________   `;
        answer1.innerText += `2 fold `;
        answer2.innerText += `5 fold `;
        answer3.innerText += `7 fold  `;
        answer4.innerText += `17 fold `;
        correct_answer = 3;
    }
    if (randomQuestion == 58) {
        question.innerText = `If Lamech was killed, he would be avenged ___________   `;
        answer1.innerText += `20 fold `;
        answer2.innerText += `77 fold `;
        answer3.innerText += `90 fold  `;
        answer4.innerText += `100 fold `;
        correct_answer = 2;
    }
    if (randomQuestion == 59) {
        question.innerText = `How many wives did Lamech have?   `;
        answer1.innerText += `1 wife `;
        answer2.innerText += `2 wives `;
        answer3.innerText += `3 wives  `;
        answer4.innerText += `4 wives `;
        correct_answer = 2;
    }
    if (randomQuestion == 60) {
        question.innerText = `What were the names of Lamech's wives?   `;
        answer1.innerText += `Chana and Aviva `;
        answer2.innerText += `Shoshana and Romi `;
        answer3.innerText += `Yale and Eliana  `;
        answer4.innerText += `Adah and Zillah `;
        correct_answer = 4;
    }
    if (randomQuestion == 61) {
        question.innerText = `Who said this? "for I have slain a man to my wounding, and a young man to my hurt."   `;
        answer1.innerText += `Cain `;
        answer2.innerText += `Lamech `;
        answer3.innerText += `Nimrod  `;
        answer4.innerText += `Mehujael `;
        correct_answer = 2;
    }
    if (randomQuestion == 62) {
        question.innerText = `Which man in the Bible never sinned   `;
        answer1.innerText += `Job `;
        answer2.innerText += `Noah `;
        answer3.innerText += `Moses  `;
        answer4.innerText += `Jesus `;
        correct_answer = 4;
    }
    if (randomQuestion == 63) {
        question.innerText = `Which man led the Israelites out of Egypt?   `;
        answer1.innerText += `Joshua `;
        answer2.innerText += `Aaron `;
        answer3.innerText += `Moses  `;
        answer4.innerText += `Samson `;
        correct_answer = 3;
    }
    
}

function level_2_Questions () {
    /** Difficult Bible Questions */
    if (randomQuestion == 1) {
        question.innerText = `“Who was the tallest man in the Bible? `;
        answer1.innerText += `Goliath `;
        answer2.innerText += `Og King of Bashan `;
        answer3.innerText += `King Saul `;
        answer4.innerText += `Lahmi `;
        correct_answer = 2;
    }
    if (randomQuestion == 2) {
        question.innerText = `What was the name of the man who was an instructor of every craftsman in bronze and iron? `;
        answer1.innerText += `Ethan `;
        answer2.innerText += `Jubal `;
        answer3.innerText += `Tubal-Cain `;
        answer4.innerText += `Seth `;
        correct_answer = 3;
    }
    if (randomQuestion == 3) {
        question.innerText = `In which land did God bury Moses when he died? `;
        answer1.innerText += `Aram `;
        answer2.innerText += `Kush `;
        answer3.innerText += `Egypt `;
        answer4.innerText += `Moab `;
        correct_answer = 4;
    }
    if (randomQuestion == 4) {
        question.innerText = `How old was Adam when he died? `;
        answer1.innerText += `830 years old `;
        answer2.innerText += `888 years old `;
        answer3.innerText += `930 years old `;
        answer4.innerText += `956 years old `;
        correct_answer = 3;
    }
    if (randomQuestion == 5) {
        question.innerText = `What did the Amonites call the giants? `;
        answer1.innerText += `Emims `;
        answer2.innerText += `Zamzummims `;
        answer3.innerText += `Nephilim `;
        answer4.innerText += `Rephaim `;
        correct_answer = 2;
    }
    if (randomQuestion == 6) {
        question.innerText = `What did the Moabites call the giants? `;
        answer1.innerText += `Emims `;
        answer2.innerText += `Zamzummims `;
        answer3.innerText += `Nephilim `;
        answer4.innerText += `Rephaim `;
        correct_answer = 1;
    }
    if (randomQuestion == 7) {
        question.innerText = `Where did Apostle Paul send Tychicus? `;
        answer1.innerText += `Ephesus `;
        answer2.innerText += `Galatia `;
        answer3.innerText += `Corinth `;
        answer4.innerText += `Rome `;
        correct_answer = 1;
    }
    if (randomQuestion == 8) {
        question.innerText = `With whom did Apostle Paul leave his cloak with? `;
        answer1.innerText += `Tychicus `;
        answer2.innerText += `Timothy `;
        answer3.innerText += `Carpus `;
        answer4.innerText += `Demas `;
        correct_answer = 3;
    }
    if (randomQuestion == 9) {
        question.innerText = `After Paul the apostle and others on the ship had landed at Syracuse, how many days did they stay? `;
        answer1.innerText += `1 day `;
        answer2.innerText += `2 days `;
        answer3.innerText += `3 days `;
        answer4.innerText += `4 days `;
        correct_answer = 3;
    }
    if (randomQuestion == 10) {
        question.innerText = `Which ship did Apostle sail on that had the figurehead of the Twin Brothers? `;
        answer1.innerText += `Ship of Antioch `;
        answer2.innerText += `Ship of Constantinople `;
        answer3.innerText += `Ship of Tarshish `;
        answer4.innerText += `Ship of Alexandria `;
        correct_answer = 4;
    }
    if (randomQuestion == 11) {
        question.innerText = `What was the name of the Twin Brothers on the ship which Apostle Paul saild? `;
        answer1.innerText += `Georgios and Alexandra `;
        answer2.innerText += `Castor and Pollux `;
        answer3.innerText += `Nikolaos and Dimitrios `;
        answer4.innerText += `Calypso and Leonidas `;
        correct_answer = 2;
    }
    if (randomQuestion == 12) {
        question.innerText = `What was the name of the man Apostle Paul healed in Melita? `;
        answer1.innerText += `Augusta `;
        answer2.innerText += `Tiberius `;
        answer3.innerText += `Gaius `;
        answer4.innerText += `Publius `;
        correct_answer = 4;
    }
    if (randomQuestion == 13) {
        question.innerText = `Out of all the people Job debated, who was the youngest of them all? `;
        answer1.innerText += `Eliphaz `;
        answer2.innerText += `Bildad `;
        answer3.innerText += `Zophar `;
        answer4.innerText += `Elihu `;
        correct_answer = 4;
    }
    if (randomQuestion == 14) {
        question.innerText = `Job's friend Eliphaz was a... `;
        answer1.innerText += `Temanite `;
        answer2.innerText += `Shuhite `;
        answer3.innerText += `Naamathite `;
        answer4.innerText += `Gazite `;
        correct_answer = 1;
    }
    if (randomQuestion == 15) {
        question.innerText = `Abishai slew how many men with his spear on a given day? `;
        answer1.innerText += `300 men `;
        answer2.innerText += `600 men `;
        answer3.innerText += `1,000 men `;
        answer4.innerText += `10,000 men `;
        correct_answer = 1;
    }
    if (randomQuestion == 16) {
        question.innerText = `Which man tried to purchase the power of the Holy Spirit `;
        answer1.innerText += `Simon `;
        answer2.innerText += `Elymas `;
        answer3.innerText += `Ananias `;
        answer4.innerText += `Demas `;
        correct_answer = 1;
    }
    if (randomQuestion == 17) {
        question.innerText = `What was Elymas the Sorcerer's other name? `;
        answer1.innerText += `Abishai `;
        answer2.innerText += `Belial `;
        answer3.innerText += `Bar-Jesus `;
        answer4.innerText += `Lucius `;
        correct_answer = 3;
    }
    if (randomQuestion == 18) {
        question.innerText = `Paul and Barnabas when to island named Paphos, but what was the name of the man they preached to? `;
        answer1.innerText += `Sergius Paulus `;
        answer2.innerText += `Porcius Festus `;
        answer3.innerText += `Antonius Felix `;
        answer4.innerText += `Cornelius `;
        correct_answer = 1;
    }
    if (randomQuestion == 19) {
        question.innerText = `What was Queen Esther's other name? `;
        answer1.innerText += `Talia `;
        answer2.innerText += `Hadassah `;
        answer3.innerText += `Menucha `;
        answer4.innerText += `Shayna  `;
        correct_answer = 2;
    }
    if (randomQuestion == 20) {
        question.innerText = `When Jesus died on the cross, in how many languages was the sign over his head written in? `;
        answer1.innerText += `1 language `;
        answer2.innerText += `2 languages `;
        answer3.innerText += `3 languages `;
        answer4.innerText += `4 languages  `;
        correct_answer = 3;
    }
    if (randomQuestion == 21) {
        question.innerText = `In Jesus' time, whose image was imprinted on their coins? `;
        answer1.innerText += `Augustus `;
        answer2.innerText += `Caesar `;
        answer3.innerText += `Titus `;
        answer4.innerText += `Domitian  `;
        correct_answer = 2;
    }
    if (randomQuestion == 22) {
        question.innerText = `Who was Jesus' closest disciple? `;
        answer1.innerText += `James `;
        answer2.innerText += `John `;
        answer3.innerText += `Peter `;
        answer4.innerText += `Thomas  `;
        correct_answer = 2;
    }
    if (randomQuestion == 23) {
        question.innerText = `Who killed Asahel? `;
        answer1.innerText += `Abner `;
        answer2.innerText += `Joab `;
        answer3.innerText += `Abishai `;
        answer4.innerText += `Shimei  `;
        correct_answer = 1;
    }
    if (randomQuestion == 24) {
        question.innerText = `Who was the fastest of the sons of Zeruiah? `;
        answer1.innerText += `Joab `;
        answer2.innerText += `Asher `;
        answer3.innerText += `Asahel `;
        answer4.innerText += `Abishai  `;
        correct_answer = 3;
    }
    if (randomQuestion == 25) {
        question.innerText = `Abishai, Joab, and Asahel were the sons of which father? `;
        answer1.innerText += `Zeruiah `;
        answer2.innerText += `Noam `;
        answer3.innerText += `Manoah `;
        answer4.innerText += `Elimelech  `;
        correct_answer = 1;
    }
    if (randomQuestion == 26) {
        question.innerText = `After Absalom had been killed, which man led the Israelites in rebellion against David?  `;
        answer1.innerText += `Shimei `;
        answer2.innerText += `Sheba `;
        answer3.innerText += `Ahitophel `;
        answer4.innerText += `Uri  `;
        correct_answer = 2;
    }
    if (randomQuestion == 27) {
        question.innerText = `Who killed Absalom?  `;
        answer1.innerText += `Joab's army `;
        answer2.innerText += `Joab `;
        answer3.innerText += `Joab's armour bearers `;
        answer4.innerText += `Cushi  `;
        correct_answer = 3;
    }
    if (randomQuestion == 28) {
        question.innerText = `Who begot Nimrod, the mighty hunter before the Lord?  `;
        answer1.innerText += `Cush `;
        answer2.innerText += `Ham `;
        answer3.innerText += `Japheth `;
        answer4.innerText += `Mizraim  `;
        correct_answer = 1;
    }
     if (randomQuestion == 29) {
        question.innerText = `In whose days according to the Bible was the Earth's only language confused and divided into many different languages?  `;
        answer1.innerText += `Serug `;
        answer2.innerText += `Peleg `;
        answer3.innerText += `Joktan `;
        answer4.innerText += `Reu  `;
        correct_answer = 2;
    }
    if (randomQuestion == 30) {
        question.innerText = `What was the name of Peleg's brother?  `;
        answer1.innerText += `Reu `;
        answer2.innerText += `Joktan `;
        answer3.innerText += `Jobab `;
        answer4.innerText += `Serug  `;
        correct_answer = 2;
    }
    if (randomQuestion == 31) {
        question.innerText = `What was the name of Peleg's father?   `;
        answer1.innerText += `Jobab `;
        answer2.innerText += `Ophir `;
        answer3.innerText += `Reu `;
        answer4.innerText += `Eber  `;
        correct_answer = 4;
    }
    if (randomQuestion == 32) {
        question.innerText = `How many sons did Eber have?   `;
        answer1.innerText += `one son `;
        answer2.innerText += `two sons `;
        answer3.innerText += `five sons `;
        answer4.innerText += `eight sons  `;
        correct_answer = 2;
    }
    if (randomQuestion == 33) {
        question.innerText = `Who did Arphaxad beget?   `;
        answer1.innerText += `Salah `;
        answer2.innerText += `Almodad `;
        answer3.innerText += `Hadoram  `;
        answer4.innerText += `Asshur  `;
        correct_answer = 1;
    }
    if (randomQuestion == 34) {
        question.innerText = `Which man in the Bible said this: "and the God that answereth by fire, let him be God"   `;
        answer1.innerText += `Elisha `;
        answer2.innerText += `Elijah `;
        answer3.innerText += `Saul  `;
        answer4.innerText += `Nathan  `;
        correct_answer = 2;
    }
    if (randomQuestion == 35) {
        question.innerText = `Huldah the prophetess, was the wife of which man?   `;
        answer1.innerText += `Achbor `;
        answer2.innerText += `Hasrah `;
        answer3.innerText += `Shallum  `;
        answer4.innerText += `Shaphan  `;
        correct_answer = 3;
    }
    if (randomQuestion == 36) {
        question.innerText = `How many sons did Jesse have?   `;
        answer1.innerText += `six sons `;
        answer2.innerText += `seven sons `;
        answer3.innerText += `eight sons  `;
        answer4.innerText += `nine sons  `;
        correct_answer = 3;
    }
    if (randomQuestion == 37) {
        question.innerText = `Candace was the queen of which nation?  `;
        answer1.innerText += `Ethiopia `;
        answer2.innerText += `Egypt `;
        answer3.innerText += `Persia  `;
        answer4.innerText += `Canaan `;
        correct_answer = 1;
    }
    if (randomQuestion == 38) {
        question.innerText = `Hazael was the king of which nation?  `;
        answer1.innerText += `Jordan `;
        answer2.innerText += `Syria `;
        answer3.innerText += `Lebanon  `;
        answer4.innerText += `Canaan `;
        correct_answer = 2;
    }
    if (randomQuestion == 39) {
        question.innerText = `Jabin was the king of which region?   `;
        answer1.innerText += `Babylon `;
        answer2.innerText += `Assyria `;
        answer3.innerText += `Hazor  `;
        answer4.innerText += `Tarshish `;
        correct_answer = 3;
    }
    if (randomQuestion == 40) {
        question.innerText = `Who slew Sisera?   `;
        answer1.innerText += `Jael `;
        answer2.innerText += `Lapidoth `;
        answer3.innerText += `Heber  `;
        answer4.innerText += `Rizpah `;
        correct_answer = 1;
    }
    if (randomQuestion == 41) {
        question.innerText = `What was the name of Deborah's husband?  `;
        answer1.innerText += `Medad `;
        answer2.innerText += `Heber `;
        answer3.innerText += `Hobab  `;
        answer4.innerText += `Lapidoth `;
        correct_answer = 4;
    }
    if (randomQuestion == 42) {
        question.innerText = `Who slew Sisera?  `;
        answer1.innerText += `Atarah `;
        answer2.innerText += `Jael `;
        answer3.innerText += `Apphia  `;
        answer4.innerText += `Haggith `;
        correct_answer = 2;
    }
    if (randomQuestion == 43) {
        question.innerText = `When Sisera asked Jael for water, what did Jael give him?  `;
        answer1.innerText += `milk `;
        answer2.innerText += `water `;
        answer3.innerText += `honey  `;
        answer4.innerText += `wine `;
        correct_answer = 1;
    }
    if (randomQuestion == 44) {
        question.innerText = `Jabin was the king of which region?  `;
        answer1.innerText += `Assyria `;
        answer2.innerText += `Aram `;
        answer3.innerText += `Philistia  `;
        answer4.innerText += `Canaan `;
        correct_answer = 4;
    }
    if (randomQuestion == 45) {
        question.innerText = `Which man went to war against the king of Canaan?   `;
        answer1.innerText += `Barak `;
        answer2.innerText += `Korah`;
        answer3.innerText += `Jabez  `;
        answer4.innerText += `Bezalel `;
        correct_answer = 1;
    }
    if (randomQuestion == 46) {
        question.innerText = `With what item was Sisera killed with?   `;
        answer1.innerText += `bow and arrow `;
        answer2.innerText += `nail and hammer`;
        answer3.innerText += `sling and stone  `;
        answer4.innerText += `sword and shield `;
        correct_answer = 2;
    }
    if (randomQuestion == 47) {
        question.innerText = `What was wrong with the Israelite army before they entered into war against the Midianites?   `;
        answer1.innerText += `they didn't put their trust in God `;
        answer2.innerText += `they had sinned and offended Almighty God`;
        answer3.innerText += `the size of their army was too large  `;
        answer4.innerText += `there weren't enough soldiers `;
        correct_answer = 3;
    }
    if (randomQuestion == 48) {
        question.innerText = `How many people died in the flood, in the book of Genesis?  `;
        answer1.innerText += `No one died `;
        answer2.innerText += `Some of them died`;
        answer3.innerText += `Most of them died  `;
        answer4.innerText += `Everyone died `;
        correct_answer = 3;
    }
    if (randomQuestion == 49) {
        question.innerText = `What was the name of Gideon's servant?  `;
        answer1.innerText += `Phurah `;
        answer2.innerText += `Ozni `;
        answer3.innerText += `Neriah  `;
        answer4.innerText += `Abdiel `;
        correct_answer = 1;
    }
    if (randomQuestion == 50) {
        question.innerText = `What was Gideon's other name?  `;
        answer1.innerText += `Adonikam `;
        answer2.innerText += `Jerubbaal `;
        answer3.innerText += `Gemariah  `;
        answer4.innerText += `Elzaphan `;
        correct_answer = 2;
    }
    if (randomQuestion == 51) {
        question.innerText = `What was the name of the first river in Genesis chapter 2?  `;
        answer1.innerText += `Euphrates `;
        answer2.innerText += `Hiddekel `;
        answer3.innerText += `Pishon  `;
        answer4.innerText += `Gihon `;
        correct_answer = 3;
    }
    if (randomQuestion == 52) {
        question.innerText = `In Genesis chapter 2, in which land did the Bible say the gold was good?  `;
        answer1.innerText += `Ethiopia `;
        answer2.innerText += `Assyria `;
        answer3.innerText += `Eden  `;
        answer4.innerText += `Havilah `;
        correct_answer = 4;
    }
    if (randomQuestion == 53) {
        question.innerText = `Which river did the Bible say would dry up?  `;
        answer1.innerText += `The Jordan `;
        answer2.innerText += `Kidron `;
        answer3.innerText += `The Nile  `;
        answer4.innerText += `Euphrates `;
        correct_answer = 4;
    }
    if (randomQuestion == 54) {
        question.innerText = `Which river in Genesis chapter 2 went towards Assyria?  `;
        answer1.innerText += `Gihon `;
        answer2.innerText += `Hiddekel `;
        answer3.innerText += `Pishon  `;
        answer4.innerText += `Jabbok `;
        correct_answer = 2;
    }
    if (randomQuestion == 55) {
        question.innerText = `How many Israelites did Moses lead out of Egypt?  `;
        answer1.innerText += `more than ten thousand `;
        answer2.innerText += `more than one hundred thousand `;
        answer3.innerText += `more than 1 million  `;
        answer4.innerText += `more than 10 million `;
        correct_answer = 3;
    }
    if (randomQuestion == 56) {
        question.innerText = `Jannes and Jambres resisted which man?  `;
        answer1.innerText += `Moses `;
        answer2.innerText += `Elijah `;
        answer3.innerText += `Gideon  `;
        answer4.innerText += `Cyrus `;
        correct_answer = 1;
    }
    if (randomQuestion == 57) {
        question.innerText = `How many children did Job beget?  `;
        answer1.innerText += `five `;
        answer2.innerText += `ten `;
        answer3.innerText += `fifteen  `;
        answer4.innerText += `twenty `;
        correct_answer = 4;
    }
    if (randomQuestion == 58) {
        question.innerText = `Upon which mountain did Noah's ark rest upon after the flood?  `;
        answer1.innerText += `Moriah `;
        answer2.innerText += `Ararat `;
        answer3.innerText += `Halak  `;
        answer4.innerText += `Zalmon  `;
        correct_answer = 2;
    }
    if (randomQuestion == 59) {
        question.innerText = `In which chapter of Genesis does it talk about God's rainbow?  `;
        answer1.innerText += `Chapter 6 `;
        answer2.innerText += `Chapter 7 `;
        answer3.innerText += `Chapter 8  `;
        answer4.innerText += `Chapter 9  `;
        correct_answer = 4;
    }
    if (randomQuestion == 60) {
        question.innerText = `Which of Noah's sons saw his nakedness?  `;
        answer1.innerText += `Shem  `;
        answer2.innerText += `Ham  `;
        answer3.innerText += `Japheth  `;
        answer4.innerText += `Gomer  `;
        correct_answer = 2;
    }
    if (randomQuestion == 61) {
        question.innerText = `How many years did Noah live for?  `;
        answer1.innerText += `815 years  `;
        answer2.innerText += `860 years  `;
        answer3.innerText += `910 years  `;
        answer4.innerText += `950 years  `;
        correct_answer = 4;
    }
    if (randomQuestion == 62) {
        question.innerText = `In Genesis 12, which land did the Bible say was east of Bethel?  `;
        answer1.innerText += `Ai  `;
        answer2.innerText += `Luz  `;
        answer3.innerText += `Beth Aven  `;
        answer4.innerText += `Gilgal  `;
        correct_answer = 1;
    }
    if (randomQuestion == 63) {
        question.innerText = `Which man did God tell not to go down to Egypt?  `;
        answer1.innerText += `Abraham   `;
        answer2.innerText += `Isaac  `;
        answer3.innerText += `Jacob  `;
        answer4.innerText += `Saul  `;
        correct_answer = 2;
    }
    if (randomQuestion == 64) {
        question.innerText = `How many times was Abraham's wife taken away from him because of her great beauty?  `;
        answer1.innerText += `once   `;
        answer2.innerText += `twice  `;
        answer3.innerText += `thrice  `;
        answer4.innerText += `four times  `;
        correct_answer = 2;
    }
    if (randomQuestion == 65) {
        question.innerText = `In which chapter of Genesis did God call Abraham a prophet?  `;
        answer1.innerText += `Chapter 20   `;
        answer2.innerText += `Chapter 23  `;
        answer3.innerText += `Chapter 25  `;
        answer4.innerText += `God never called Abraham a prophet  `;
        correct_answer = 1;
    }
    if (randomQuestion == 66) {
        question.innerText = `In Genesis 13, after Abraham and Lot left Egypt, in which direction did they go?  `;
        answer1.innerText += `North    `;
        answer2.innerText += `East   `;
        answer3.innerText += `South   `;
        answer4.innerText += `West  `;
        correct_answer = 3;
    }
    if (randomQuestion == 67) {
        question.innerText = `What was the first plague with which God plagued Egypt?  `;
        answer1.innerText += `Frogs    `;
        answer2.innerText += `Darkness that could be felt   `;
        answer3.innerText += `Turning their water into blood   `;
        answer4.innerText += `Turning their rods into snakes  `;
        correct_answer = 3;
    }
    if (randomQuestion == 68) {
        question.innerText = `What was the second plague with which God plagued Egypt?  `;
        answer1.innerText += `Frogs    `;
        answer2.innerText += `Darkness that could be felt   `;
        answer3.innerText += `Turning their water into blood   `;
        answer4.innerText += `Turning their rods into snakes  `;
        correct_answer = 1;
    }
    if (randomQuestion == 69) {
        question.innerText = `What was the third plague with which God plagued Egypt?  `;
        answer1.innerText += `Frogs    `;
        answer2.innerText += `flies   `;
        answer3.innerText += `lice   `;
        answer4.innerText += `turning their water into blood  `;
        correct_answer = 3;
    }
    if (randomQuestion == 70) {
        question.innerText = `What was the fourth plague with which God plagued Egypt?  `;
        answer1.innerText += `Frogs    `;
        answer2.innerText += `flies   `;
        answer3.innerText += `lice   `;
        answer4.innerText += `turning their water into blood  `;
        correct_answer = 2;
    }
    if (randomQuestion == 71) {
        question.innerText = `What was the fifth plague with which God plagued Egypt?  `;
        answer1.innerText += `body sores    `;
        answer2.innerText += `flies   `;
        answer3.innerText += `lice   `;
        answer4.innerText += `the death of their livestock  `;
        correct_answer = 4;
    }
    if (randomQuestion == 72) {
        question.innerText = `What was the sixth plague with which God plagued Egypt?  `;
        answer1.innerText += `body sores    `;
        answer2.innerText += `flies   `;
        answer3.innerText += `lice   `;
        answer4.innerText += `the death of their livestock  `;
        correct_answer = 1;
    }
    if (randomQuestion == 73) {
        question.innerText = `What was the seventh plague with which God plagued Egypt?  `;
        answer1.innerText += `body sores    `;
        answer2.innerText += `flies   `;
        answer3.innerText += `hail and fire   `;
        answer4.innerText += `the death of their livestock  `;
        correct_answer = 3;
    }
    if (randomQuestion == 74) {
        question.innerText = `What was the eighth plague with which God plagued Egypt?  `;
        answer1.innerText += `the deaths of their firstborn, both man and beast    `;
        answer2.innerText += `darkness that could be felt   `;
        answer3.innerText += `hail and fire   `;
        answer4.innerText += `locusts  `;
        correct_answer = 4;
    }
    if (randomQuestion == 75) {
        question.innerText = `What was the ninth plague with which God plagued Egypt?  `;
        answer1.innerText += `the deaths of their firstborn, both man and beast    `;
        answer2.innerText += `darkness that could be felt   `;
        answer3.innerText += `hail and fire   `;
        answer4.innerText += `locusts  `;
        correct_answer = 2;
    }
    if (randomQuestion == 76) {
        question.innerText = `What was the tenth plague with which God plagued Egypt?  `;
        answer1.innerText += `the deaths of their firstborn, both man and beast    `;
        answer2.innerText += `darkness that could be felt   `;
        answer3.innerText += `hail and fire   `;
        answer4.innerText += `locusts  `;
        correct_answer = 1;
    }
    if (randomQuestion == 77) {
        question.innerText = `When the Lord God plagued Egypt, what was the name of the land that was not plagued?  `;
        answer1.innerText += `Avaris    `;
        answer2.innerText += `Goshen   `;
        answer3.innerText += `Noph   `;
        answer4.innerText += `Zoan  `;
        correct_answer = 2;
    }
    if (randomQuestion == 78) {
        question.innerText = `How many nights did Daniel spend in the lion's den?  `;
        answer1.innerText += `1 night    `;
        answer2.innerText += `2 nights   `;
        answer3.innerText += `3 nights   `;
        answer4.innerText += `6 nights  `;
        correct_answer = 1;
    }
    if (randomQuestion == 79) {
        question.innerText = `When God plagued Egypt with darkness, for how many days were they not able to move around?  `;
        answer1.innerText += `1 day    `;
        answer2.innerText += `2 days   `;
        answer3.innerText += `3 days   `;
        answer4.innerText += `6 days  `;
        correct_answer = 3;
    }
    if (randomQuestion == 80) {
        question.innerText = `On which day did God create light?  `;
        answer1.innerText += `day one    `;
        answer2.innerText += `day two   `;
        answer3.innerText += `day three   `;
        answer4.innerText += `day four  `;
        correct_answer = 1;
    }
    if (randomQuestion == 81) {
        question.innerText = `On which day did God create the heavens?  `;
        answer1.innerText += `day one    `;
        answer2.innerText += `day two   `;
        answer3.innerText += `day three   `;
        answer4.innerText += `day four  `;
        correct_answer = 2;
    }
    if (randomQuestion == 82) {
        question.innerText = `On which day did God create the land and the seas?  `;
        answer1.innerText += `day one    `;
        answer2.innerText += `day two   `;
        answer3.innerText += `day three   `;
        answer4.innerText += `day four  `;
        correct_answer = 3;
    }
    if (randomQuestion == 83) {
        question.innerText = `On which day did God create plants and trees?  `;
        answer1.innerText += `day three    `;
        answer2.innerText += `day four   `;
        answer3.innerText += `day five   `;
        answer4.innerText += `day six  `;
        correct_answer = 1;
    }
    if (randomQuestion == 84) {
        question.innerText = `On which day did God create the Sun, moon and stars?  `;
        answer1.innerText += `day three    `;
        answer2.innerText += `day four   `;
        answer3.innerText += `day five   `;
        answer4.innerText += `day six  `;
        correct_answer = 2;
    }
    if (randomQuestion == 85) {
        question.innerText = `On which day did God create the birds and sea mammals?  `;
        answer1.innerText += `day three    `;
        answer2.innerText += `day four   `;
        answer3.innerText += `day five   `;
        answer4.innerText += `day six  `;
        correct_answer = 3;
    }
    if (randomQuestion == 86) {
        question.innerText = `On which day did God create the land animals and humans?  `;
        answer1.innerText += `day three    `;
        answer2.innerText += `day four   `;
        answer3.innerText += `day five   `;
        answer4.innerText += `day six  `;
        correct_answer = 4;
    }
    if (randomQuestion == 87) {
        question.innerText = `Before God caused it to rain on the Earth in the beginning, what watered the ground?  `;
        answer1.innerText += `a mist    `;
        answer2.innerText += `an angel   `;
        answer3.innerText += `the river of Eden   `;
        answer4.innerText += `the ground din't need watering yet  `;
        correct_answer = 1;
    }
    if (randomQuestion == 88) {
        question.innerText = `How many wives did Elkanah have?  `;
        answer1.innerText += `1 wife    `;
        answer2.innerText += `2 wives   `;
        answer3.innerText += `3 wives   `;
        answer4.innerText += `4 wives  `;
        correct_answer = 2;
    }
    if (randomQuestion == 89) {
        question.innerText = `Which of Elkanah's wives kept making fun of Hannah?  `;
        answer1.innerText += `Peninnah    `;
        answer2.innerText += `Aviva   `;
        answer3.innerText += `Elisheva   `;
        answer4.innerText += `Hadassah  `;
        correct_answer = 1;
    }
    if (randomQuestion == 90) {
        question.innerText = `Why did Peninnah keep making fun of Hannah?  `;
        answer1.innerText += `Because she was fat    `;
        answer2.innerText += `Because she was blind   `;
        answer3.innerText += `Because she was barren   `;
        answer4.innerText += `Because she was lame  `;
        correct_answer = 3;
    }
    if (randomQuestion == 91) {
        question.innerText = `How many siblings did Samuel have?  `;
        answer1.innerText += `He didn't have any siblings    `;
        answer2.innerText += `1 sibling   `;
        answer3.innerText += `3 siblings   `;
        answer4.innerText += `5 siblings  `;
        correct_answer = 4;
    }
    if (randomQuestion == 92) {
        question.innerText = `After Cain killed his brother Abel, and became a fugitive, in which land did he dwell?  `;
        answer1.innerText += `Nod    `;
        answer2.innerText += `Cush   `;
        answer3.innerText += `Haran   `;
        answer4.innerText += `Mesopotamia  `;
        correct_answer = 1;
    }
    if (randomQuestion == 93) {
        question.innerText = `Nod was ______ of Eden  `;
        answer1.innerText += `North    `;
        answer2.innerText += `East   `;
        answer3.innerText += `South   `;
        answer4.innerText += `West  `;
        correct_answer = 2;
    }
    if (randomQuestion == 94) {
        question.innerText = `Who was the father of all who dwell in tents and have cattle?  `;
        answer1.innerText += `Jabal    `;
        answer2.innerText += `Jubal   `;
        answer3.innerText += `Tubal-Cain   `;
        answer4.innerText += `Chalcol  `;
        correct_answer = 1;
    }
    if (randomQuestion == 95) {
        question.innerText = `Who was the father of all who handle the harp and organ?  `;
        answer1.innerText += `Jabal    `;
        answer2.innerText += `Jubal   `;
        answer3.innerText += `Tubal-Cain   `;
        answer4.innerText += `Chalcol  `;
        correct_answer = 2;
    }
    if (randomQuestion == 96) {
        question.innerText = `Every year, Elkanah and his wives went to _________ to worship and sacrifice to the Lord of Hosts  `;
        answer1.innerText += `Shiloh    `;
        answer2.innerText += `Jerusalem   `;
        answer3.innerText += `Bethel   `;
        answer4.innerText += `Israel  `;
        correct_answer = 1;
    }
    if (randomQuestion == 97) {
        question.innerText = `How often did Peninnah provoke Hannah?  `;
        answer1.innerText += `Every day    `;
        answer2.innerText += `Every week   `;
        answer3.innerText += `Every month   `;
        answer4.innerText += `Every year  `;
        correct_answer = 4;
    }
    if (randomQuestion == 98) {
        question.innerText = `What did Samuel's mom make for him every year, when she came to Shiloh every year to sacrifice?  `;
        answer1.innerText += `bread and cakes    `;
        answer2.innerText += `sandals   `;
        answer3.innerText += `A little coat   `;
        answer4.innerText += `a blanket  `;
        correct_answer = 3;
    }
    if (randomQuestion == 99) {
        question.innerText = `How often did Hannah weep?  `;
        answer1.innerText += `Every day    `;
        answer2.innerText += `Every week   `;
        answer3.innerText += `Every month   `;
        answer4.innerText += `Every year  `;
        correct_answer = 4;
    }
    if (randomQuestion == 100) {
        question.innerText = `How many sons did Elkanah think he was worth more than to Hannah?  `;
        answer1.innerText += `1 son    `;
        answer2.innerText += `5 sons   `;
        answer3.innerText += `10 sons   `;
        answer4.innerText += `20 sons  `;
        correct_answer = 3;
    }
    if (randomQuestion == 101) {
        question.innerText = `When did Hannah pray at Shiloh?  `;
        answer1.innerText += `after eating    `;
        answer2.innerText += `after making her vow   `;
        answer3.innerText += `after being provoked   `;
        answer4.innerText += `after washing her hands  `;
        correct_answer = 1;
    }
    if (randomQuestion == 102) {
        question.innerText = `What did Eli think of Hannah when he saw her praying?  `;
        answer1.innerText += `he thought she was drunk    `;
        answer2.innerText += `he thought she was depressed   `;
        answer3.innerText += `he thought she was a sinner   `;
        answer4.innerText += `he thought she was devoted  `;
        correct_answer = 1;
    }
    if (randomQuestion == 103) {
        question.innerText = `Where did Elkanah and his wives live?  `;
        answer1.innerText += `Ephraim    `;
        answer2.innerText += `Ramah   `;
        answer3.innerText += `Sechu   `;
        answer4.innerText += `Hebron  `;
        correct_answer = 2;
    }
    if (randomQuestion == 104) {
        question.innerText = `What was the name of Elkanah's father?  `;
        answer1.innerText += `Galal    `;
        answer2.innerText += `Zephaniah   `;
        answer3.innerText += `Jeroham   `;
        answer4.innerText += `Asa  `;
        correct_answer = 3;
    }
    if (randomQuestion == 105) {
        question.innerText = `Prophet Samuel died in ________  `;
        answer1.innerText += `Ramathaim Zophim    `;
        answer2.innerText += `Gibeah   `;
        answer3.innerText += `Ramath-negeb   `;
        answer4.innerText += `Shechem  `;
        correct_answer = 1;
    }
    if (randomQuestion == 106) {
        question.innerText = `And David arose, and went down to the wilderness of _______.  `;
        answer1.innerText += `Ziph    `;
        answer2.innerText += `En-gedi   `;
        answer3.innerText += `Sin   `;
        answer4.innerText += `Paran  `;
        correct_answer = 4;
    }
    if (randomQuestion == 107) {
        question.innerText = `Why did Hannah stop going to Shiloh every year to offer the sacrifice?  `;
        answer1.innerText += `she was sad    `;
        answer2.innerText += `because she was barren   `;
        answer3.innerText += `she hadn't weaned her child yet   `;
        answer4.innerText += `she was unclean  `;
        correct_answer = 3;
    }
    if (randomQuestion == 108) {
        question.innerText = `When Hannah finally returned to Shiloh with her son, what did she bring?  `;
        answer1.innerText += `3 bullocks, one ephah of flour, and a bottle of wine    `;
        answer2.innerText += `3 lambs, two ephahs of flour, and grain offerings   `;
        answer3.innerText += `2 doves and sin offerings   `;
        answer4.innerText += `1 ram  `;
        correct_answer = 1;
    }
    if (randomQuestion == 109) {
        question.innerText = `What promise did Hannah make to God concerning Samuel's hair?  `;
        answer1.innerText += `Hannah never made a promise about Samuel's hair    `;
        answer2.innerText += `his hair would be tied into 7 knots   `;
        answer3.innerText += `some of his hair would be stored for a ritual   `;
        answer4.innerText += `his hair would not be cut  `;
        correct_answer = 4;
    }
    if (randomQuestion == 110) {
        question.innerText = `What happened to Hannah after she finished talking to Eli?  `;
        answer1.innerText += `she offered a burn offering to the Lord    `;
        answer2.innerText += `she was no longer sad   `;
        answer3.innerText += `Peninnah provoked her again   `;
        answer4.innerText += `Eli thought she was drunk  `;
        correct_answer = 2;
    }
    if (randomQuestion == 111) {
        question.innerText = `What did God place on the east of the garden of Eden?  `;
        answer1.innerText += `a fiery spirit and a bronze gate    `;
        answer2.innerText += `archangels and cherubim   `;
        answer3.innerText += `Cherubims and a flaming sword   `;
        answer4.innerText += `Jesus and the Holy Spirit  `;
        correct_answer = 3;
    }
    if (randomQuestion == 112) {
        question.innerText = `How many pairs of clean animals did Noah take into the ark?  `;
        answer1.innerText += `1 pair    `;
        answer2.innerText += `2 pairs   `;
        answer3.innerText += `6 pairs   `;
        answer4.innerText += `7 pairs  `;
        correct_answer = 4;
    }
    if (randomQuestion == 113) {
        question.innerText = `During the flood, for how many days did it rain upon the Earth?  `;
        answer1.innerText += `40 days    `;
        answer2.innerText += `100 days   `;
        answer3.innerText += `about 1 year   `;
        answer4.innerText += `about 2 years  `;
        correct_answer = 1;
    }
    if (randomQuestion == 114) {
        question.innerText = `How many pairs of unclean animals did Noah take into the ark?  `;
        answer1.innerText += `1 pair    `;
        answer2.innerText += `2 pairs   `;
        answer3.innerText += `6 pairs   `;
        answer4.innerText += `7 pairs  `;
        correct_answer = 2;
    }
    if (randomQuestion == 115) {
        question.innerText = `How old was Noah when the flood started?  `;
        answer1.innerText += `500    `;
        answer2.innerText += `599   `;
        answer3.innerText += `600   `;
        answer4.innerText += `601  `;
        correct_answer = 3;
    }
    if (randomQuestion == 116) {
        question.innerText = `How many humans entered Noah's ark?  `;
        answer1.innerText += `1 human    `;
        answer2.innerText += `2 humans  `;
        answer3.innerText += `8 humans   `;
        answer4.innerText += `16 humans  `;
        correct_answer = 3;
    }
    if (randomQuestion == 117) {
        question.innerText = `What type of material did Noah make the ark out of?  `;
        answer1.innerText += `cedar    `;
        answer2.innerText += `sycamore wood  `;
        answer3.innerText += `fir   `;
        answer4.innerText += `gopher wood  `;
        correct_answer = 4;
    }
    if (randomQuestion == 118) {
        question.innerText = `What was the length of Noah's ark?  `;
        answer1.innerText += `150 cubits    `;
        answer2.innerText += `200 cubits  `;
        answer3.innerText += `250 cubits   `;
        answer4.innerText += `300 cubits  `;
        correct_answer = 4;
    }
    if (randomQuestion == 119) {
        question.innerText = `What was the width of Noah's ark?  `;
        answer1.innerText += `50 cubits   `;
        answer2.innerText += `100 cubits  `;
        answer3.innerText += `150 cubits   `;
        answer4.innerText += `200 cubits  `;
        correct_answer = 1;
    }
    if (randomQuestion == 120) {
        question.innerText = `What was the height of Noah's ark?  `;
        answer1.innerText += `30 cubits   `;
        answer2.innerText += `60 cubits  `;
        answer3.innerText += `90 cubits   `;
        answer4.innerText += `120 cubits  `;
        correct_answer = 1;
    }
    if (randomQuestion == 121) {
        question.innerText = `What is the shortest verse in the Bible?  `;
        answer1.innerText += `Exodus 20:15   `;
        answer2.innerText += `John 11:35  `;
        answer3.innerText += `Luke 17:32   `;
        answer4.innerText += `1 Thessalonians 5:17  `;
        correct_answer = 2;
    }
    
}

function level_3_Questions () {
    /* Level 3 is hard because you have to tell Bible.io how many verses are in a specific 
    chapter from the Bible */
    if (randomQuestion == 1) {
        question.innerText = `How many verses are in Genesis Chapter 1? `;
        answer1.innerText += `25 `;
        answer2.innerText += `31 `;
        answer3.innerText += `36 `;
        answer4.innerText += `42 `;
        correct_answer = 2;
    }
    if (randomQuestion == 2) {
        question.innerText = `How many verses are in Genesis Chapter 2? `;
        answer1.innerText += `25 `;
        answer2.innerText += `31 `;
        answer3.innerText += `36 `;
        answer4.innerText += `42 `;
        correct_answer = 1;
    }
    if (randomQuestion == 3) {
        question.innerText = `How many verses are in Genesis Chapter 3? `;
        answer1.innerText += `18 `;
        answer2.innerText += `21 `;
        answer3.innerText += `24 `;
        answer4.innerText += `27 `;
        correct_answer = 2;
    }
    if (randomQuestion == 4) {
        question.innerText = `How many verses are in Genesis Chapter 4? `;
        answer1.innerText += `20 `;
        answer2.innerText += `22 `;
        answer3.innerText += `24 `;
        answer4.innerText += `26 `;
        correct_answer = 4;
    }
    if (randomQuestion == 5) {
        question.innerText = `How many verses are in Genesis Chapter 5? `;
        answer1.innerText += `32 `;
        answer2.innerText += `35 `;
        answer3.innerText += `38 `;
        answer4.innerText += `41 `;
        correct_answer = 1;
    }
    if (randomQuestion == 6) {
        question.innerText = `How many verses are in Genesis Chapter 6? `;
        answer1.innerText += `18 `;
        answer2.innerText += `22 `;
        answer3.innerText += `26 `;
        answer4.innerText += `30 `;
        correct_answer = 2;
    }
    if (randomQuestion == 7) {
        question.innerText = `How many verses are in Genesis Chapter 7? `;
        answer1.innerText += `20 `;
        answer2.innerText += `22 `;
        answer3.innerText += `24 `;
        answer4.innerText += `26 `;
        correct_answer = 3;
    }
    if (randomQuestion == 8) {
        question.innerText = `How many verses are in Genesis Chapter 8? `;
        answer1.innerText += `20 `;
        answer2.innerText += `22 `;
        answer3.innerText += `24 `;
        answer4.innerText += `26 `;
        correct_answer = 2;
    }
    if (randomQuestion == 9) {
        question.innerText = `How many verses are in Genesis Chapter 9? `;
        answer1.innerText += `20 `;
        answer2.innerText += `23 `;
        answer3.innerText += `26 `;
        answer4.innerText += `29 `;
        correct_answer = 4;
    }
    if (randomQuestion == 10) {
        question.innerText = `How many verses are in Genesis Chapter 10? `;
        answer1.innerText += `32 `;
        answer2.innerText += `35 `;
        answer3.innerText += `38 `;
        answer4.innerText += `41 `;
        correct_answer = 1;
    }
    if (randomQuestion == 11) {
        question.innerText = `How many verses are in Genesis Chapter 11? `;
        answer1.innerText += `32 `;
        answer2.innerText += `35 `;
        answer3.innerText += `38 `;
        answer4.innerText += `41 `;
        correct_answer = 1;
    }
    if (randomQuestion == 12) {
        question.innerText = `How many verses are in Genesis Chapter 12? `;
        answer1.innerText += `18 `;
        answer2.innerText += `20 `;
        answer3.innerText += `22 `;
        answer4.innerText += `24 `;
        correct_answer = 2;
    }
    if (randomQuestion == 13) {
        question.innerText = `How many verses are in Genesis Chapter 13? `;
        answer1.innerText += `14 `;
        answer2.innerText += `16 `;
        answer3.innerText += `18 `;
        answer4.innerText += `20 `;
        correct_answer = 3;
    }
    if (randomQuestion == 14) {
        question.innerText = `How many verses are in Genesis Chapter 14? `;
        answer1.innerText += `15 `;
        answer2.innerText += `18 `;
        answer3.innerText += `21 `;
        answer4.innerText += `24 `;
        correct_answer = 4;
    }
    if (randomQuestion == 15) {
        question.innerText = `How many verses are in Genesis Chapter 15? `;
        answer1.innerText += `21 `;
        answer2.innerText += `23 `;
        answer3.innerText += `25 `;
        answer4.innerText += `27 `;
        correct_answer = 1;
    }
    if (randomQuestion == 16) {
        question.innerText = `How many verses are in Genesis Chapter 16? `;
        answer1.innerText += `14 `;
        answer2.innerText += `16 `;
        answer3.innerText += `18 `;
        answer4.innerText += `20 `;
        correct_answer = 2;
    }
    if (randomQuestion == 17) {
        question.innerText = `How many verses are in Genesis Chapter 17? `;
        answer1.innerText += `21 `;
        answer2.innerText += `24 `;
        answer3.innerText += `27 `;
        answer4.innerText += `30 `;
        correct_answer = 3;
    }
    if (randomQuestion == 18) {
        question.innerText = `How many verses are in Genesis Chapter 18? `;
        answer1.innerText += `24 `;
        answer2.innerText += `27 `;
        answer3.innerText += `30 `;
        answer4.innerText += `33 `;
        correct_answer = 4;
    }
    if (randomQuestion == 19) {
        question.innerText = `How many verses are in Genesis Chapter 19? `;
        answer1.innerText += `38 `;
        answer2.innerText += `40 `;
        answer3.innerText += `42 `;
        answer4.innerText += `44 `;
        correct_answer = 1;
    }
    if (randomQuestion == 20) {
        question.innerText = `How many verses are in Genesis Chapter 20? `;
        answer1.innerText += `16 `;
        answer2.innerText += `18 `;
        answer3.innerText += `20 `;
        answer4.innerText += `22 `;
        correct_answer = 2;
    }
    if (randomQuestion == 21) {
        question.innerText = `How many verses are in Genesis Chapter 21? `;
        answer1.innerText += `28 `;
        answer2.innerText += `31 `;
        answer3.innerText += `34 `;
        answer4.innerText += `37 `;
        correct_answer = 3;
    }
    if (randomQuestion == 22) {
        question.innerText = `How many verses are in Genesis Chapter 22? `;
        answer1.innerText += `15 `;
        answer2.innerText += `18 `;
        answer3.innerText += `21 `;
        answer4.innerText += `24 `;
        correct_answer = 4;
    }
    if (randomQuestion == 23) {
        question.innerText = `How many verses are in Genesis Chapter 23? `;
        answer1.innerText += `20 `;
        answer2.innerText += `23 `;
        answer3.innerText += `26 `;
        answer4.innerText += `29 `;
        correct_answer = 1;
    }
    if (randomQuestion == 24) {
        question.innerText = `How many verses are in Genesis Chapter 24? `;
        answer1.innerText += `64 `;
        answer2.innerText += `67 `;
        answer3.innerText += `70 `;
        answer4.innerText += `73 `;
        correct_answer = 2;
    }
    if (randomQuestion == 25) {
        question.innerText = `How many verses are in Genesis Chapter 25? `;
        answer1.innerText += `14 `;
        answer2.innerText += `24 `;
        answer3.innerText += `34 `;
        answer4.innerText += `44 `;
        correct_answer = 3;
    }
    if (randomQuestion == 26) {
        question.innerText = `How many verses are in Genesis Chapter 26? `;
        answer1.innerText += `26 `;
        answer2.innerText += `29 `;
        answer3.innerText += `32 `;
        answer4.innerText += `35 `;
        correct_answer = 4;
    }
    if (randomQuestion == 27) {
        question.innerText = `How many verses are in Genesis Chapter 27? `;
        answer1.innerText += `46 `;
        answer2.innerText += `51 `;
        answer3.innerText += `56 `;
        answer4.innerText += `61 `;
        correct_answer = 1;
    }
    if (randomQuestion == 28) {
        question.innerText = `How many verses are in Genesis Chapter 28? `;
        answer1.innerText += `19 `;
        answer2.innerText += `22 `;
        answer3.innerText += `25 `;
        answer4.innerText += `28 `;
        correct_answer = 2;
    }
    if (randomQuestion == 29) {
        question.innerText = `How many verses are in Genesis Chapter 29? `;
        answer1.innerText += `29 `;
        answer2.innerText += `32 `;
        answer3.innerText += `35 `;
        answer4.innerText += `38 `;
        correct_answer = 3;
    }
    if (randomQuestion == 30) {
        question.innerText = `How many verses are in Genesis Chapter 30? `;
        answer1.innerText += `34 `;
        answer2.innerText += `37 `;
        answer3.innerText += `40 `;
        answer4.innerText += `43 `;
        correct_answer = 4;
    }
    if (randomQuestion == 31) {
        question.innerText = `How many verses are in Genesis Chapter 31? `;
        answer1.innerText += `55 `;
        answer2.innerText += `65 `;
        answer3.innerText += `75 `;
        answer4.innerText += `85 `;
        correct_answer = 1;
    }
    if (randomQuestion == 32) {
        question.innerText = `How many verses are in Genesis Chapter 32? `;
        answer1.innerText += `29 `;
        answer2.innerText += `32 `;
        answer3.innerText += `35 `;
        answer4.innerText += `38 `;
        correct_answer = 2;
    }
    if (randomQuestion == 33) {
        question.innerText = `How many verses are in Genesis Chapter 33? `;
        answer1.innerText += `14 `;
        answer2.innerText += `17 `;
        answer3.innerText += `20 `;
        answer4.innerText += `23 `;
        correct_answer = 3;
    }
    if (randomQuestion == 34) {
        question.innerText = `How many verses are in Genesis Chapter 34? `;
        answer1.innerText += `22 `;
        answer2.innerText += `25 `;
        answer3.innerText += `28 `;
        answer4.innerText += `31 `;
        correct_answer = 4;
    }
    if (randomQuestion == 35) {
        question.innerText = `How many verses are in Genesis Chapter 35? `;
        answer1.innerText += `29 `;
        answer2.innerText += `32 `;
        answer3.innerText += `35 `;
        answer4.innerText += `38 `;
        correct_answer = 1;
    }
    if (randomQuestion == 36) {
        question.innerText = `How many verses are in Genesis Chapter 36? `;
        answer1.innerText += `40 `;
        answer2.innerText += `43 `;
        answer3.innerText += `46 `;
        answer4.innerText += `49 `;
        correct_answer = 2;
    }
    if (randomQuestion == 37) {
        question.innerText = `How many verses are in Genesis Chapter 37? `;
        answer1.innerText += `30 `;
        answer2.innerText += `33 `;
        answer3.innerText += `36 `;
        answer4.innerText += `39 `;
        correct_answer = 3;
    }
    if (randomQuestion == 38) {
        question.innerText = `How many verses are in Genesis Chapter 38? `;
        answer1.innerText += `21 `;
        answer2.innerText += `24 `;
        answer3.innerText += `27 `;
        answer4.innerText += `30 `;
        correct_answer = 4;
    }
    if (randomQuestion == 39) {
        question.innerText = `How many verses are in Genesis Chapter 39? `;
        answer1.innerText += `23 `;
        answer2.innerText += `26 `;
        answer3.innerText += `29 `;
        answer4.innerText += `32 `;
        correct_answer = 1;
    }
    if (randomQuestion == 40) {
        question.innerText = `How many verses are in Genesis Chapter 40? `;
        answer1.innerText += `23 `;
        answer2.innerText += `26 `;
        answer3.innerText += `29 `;
        answer4.innerText += `32 `;
        correct_answer = 1;
    }
    if (randomQuestion == 41) {
        question.innerText = `How many verses are in Genesis Chapter 41? `;
        answer1.innerText += `54 `;
        answer2.innerText += `57 `;
        answer3.innerText += `60 `;
        answer4.innerText += `63 `;
        correct_answer = 2;
    }
    if (randomQuestion == 42) {
        question.innerText = `How many verses are in Genesis Chapter 42? `;
        answer1.innerText += `32 `;
        answer2.innerText += `35 `;
        answer3.innerText += `38 `;
        answer4.innerText += `41 `;
        correct_answer = 3;
    }
    if (randomQuestion == 43) {
        question.innerText = `How many verses are in Genesis Chapter 43? `;
        answer1.innerText += `25 `;
        answer2.innerText += `28 `;
        answer3.innerText += `31 `;
        answer4.innerText += `34 `;
        correct_answer = 4;
    }
    if (randomQuestion == 44) {
        question.innerText = `How many verses are in Genesis Chapter 44? `;
        answer1.innerText += `25 `;
        answer2.innerText += `28 `;
        answer3.innerText += `31 `;
        answer4.innerText += `34 `;
        correct_answer = 4;
    }
    if (randomQuestion == 45) {
        question.innerText = `How many verses are in Genesis Chapter 45? `;
        answer1.innerText += `28 `;
        answer2.innerText += `31 `;
        answer3.innerText += `34 `;
        answer4.innerText += `37 `;
        correct_answer = 1;
    }
    if (randomQuestion == 46) {
        question.innerText = `How many verses are in Genesis Chapter 46? `;
        answer1.innerText += `31 `;
        answer2.innerText += `34 `;
        answer3.innerText += `37 `;
        answer4.innerText += `40 `;
        correct_answer = 2;
    }
    if (randomQuestion == 47) {
        question.innerText = `How many verses are in Genesis Chapter 47? `;
        answer1.innerText += `25 `;
        answer2.innerText += `28 `;
        answer3.innerText += `31 `;
        answer4.innerText += `34 `;
        correct_answer = 3;
    }
    if (randomQuestion == 48) {
        question.innerText = `How many verses are in Genesis Chapter 48? `;
        answer1.innerText += `13 `;
        answer2.innerText += `16 `;
        answer3.innerText += `19 `;
        answer4.innerText += `22 `;
        correct_answer = 4;
    }
    if (randomQuestion == 49) {
        question.innerText = `How many verses are in Genesis Chapter 49? `;
        answer1.innerText += `33 `;
        answer2.innerText += `36 `;
        answer3.innerText += `39 `;
        answer4.innerText += `42 `;
        correct_answer = 1;
    }
    if (randomQuestion == 50) {
        question.innerText = `How many verses are in Genesis Chapter 50? `;
        answer1.innerText += `23 `;
        answer2.innerText += `26 `;
        answer3.innerText += `29 `;
        answer4.innerText += `32 `;
        correct_answer = 2;
    }
    if (randomQuestion == 51) {
        question.innerText = `How many chapters are there in the book of Genesis? `;
        answer1.innerText += `48 `;
        answer2.innerText += `49 `;
        answer3.innerText += `50 `;
        answer4.innerText += `51 `;
        correct_answer = 3;
    }
    if (randomQuestion == 52) {
        question.innerText = `How many verses are in Exodus 1? `;
        answer1.innerText += `13 `;
        answer2.innerText += `16 `;
        answer3.innerText += `19 `;
        answer4.innerText += `22 `;
        correct_answer = 4;
    }
    if (randomQuestion == 53) {
        question.innerText = `How many verses are in Exodus 2? `;
        answer1.innerText += `25 `;
        answer2.innerText += `27 `;
        answer3.innerText += `29 `;
        answer4.innerText += `31 `;
        correct_answer = 1;
    }
    if (randomQuestion == 54) {
        question.innerText = `How many verses are in Exodus 3? `;
        answer1.innerText += `20 `;
        answer2.innerText += `22 `;
        answer3.innerText += `24 `;
        answer4.innerText += `26 `;
        correct_answer = 2;
    }
    if (randomQuestion == 55) {
        question.innerText = `How many verses are in Exodus 4? `;
        answer1.innerText += `25 `;
        answer2.innerText += `28 `;
        answer3.innerText += `31 `;
        answer4.innerText += `34 `;
        correct_answer = 3;
    }
    if (randomQuestion == 56) {
        question.innerText = `How many verses are in Exodus 5? `;
        answer1.innerText += `17 `;
        answer2.innerText += `19 `;
        answer3.innerText += `21 `;
        answer4.innerText += `23 `;
        correct_answer = 4;
    }
    if (randomQuestion == 57) {
        question.innerText = `How many verses are in Exodus 6? `;
        answer1.innerText += `30 `;
        answer2.innerText += `33 `;
        answer3.innerText += `36 `;
        answer4.innerText += `39 `;
        correct_answer = 1;
    }
    if (randomQuestion == 58) {
        question.innerText = `How many verses are in Exodus 7? `;
        answer1.innerText += `22 `;
        answer2.innerText += `25 `;
        answer3.innerText += `28 `;
        answer4.innerText += `31 `;
        correct_answer = 2;
    }
    if (randomQuestion == 59) {
        question.innerText = `How many verses are in Exodus 8? `;
        answer1.innerText += `26 `;
        answer2.innerText += `29 `;
        answer3.innerText += `32 `;
        answer4.innerText += `35 `;
        correct_answer = 3;
    }
}

function level_4_Questions () {
    /** The reason why level 4 is EXTREME, is because it will just be verses from the Bible, and the player will have
     * to answer exactly where it is located in the Bible
     */
    if (randomQuestion == 1) {
        question.innerText = `“For, brethren, ye have been called unto liberty; only use not liberty for an occasion to the flesh, but by love serve one another.” `;
        answer1.innerText += `John 3:16 `;
        answer2.innerText += `Galatians 5:13 `;
        answer3.innerText += `Romans 5:4 `;
        answer4.innerText += `Romans 11:9 `;
        correct_answer = 2;
    }
    if (randomQuestion == 2) {
        question.innerText = `Let your light so shine before men, that they may see your good works, and glorify your Father which is in heaven.`;
        answer1.innerText += `Mark 8:3 `;
        answer2.innerText += `Mark 16:4 `;
        answer3.innerText += `Mark 6:9 `;
        answer4.innerText += `Matthew 5:16 `;
        correct_answer = 4;
    }
    if (randomQuestion == 3) {
        question.innerText = `But we are all as an unclean thing, and all our righteousnesses are as filthy rags; and we all do fade as a leaf; and our iniquities, like the wind, have taken us away.`;
        answer1.innerText += `Jeremiah 25:11 `;
        answer2.innerText += `Isaiah 64:6 `;
        answer3.innerText += `Isaiah 10:11 `;
        answer4.innerText += `Jeremiah 9:2 `;
        correct_answer = 2;
    }
    if (randomQuestion == 4) {
        question.innerText = `Blessed is the man that walketh not in the counsel of the ungodly, nor standeth in the way of sinners, nor sitteth in the seat of the scornful.`;
        answer1.innerText += `Proverbs 10:9 `;
        answer2.innerText += `Psalms 10:11 `;
        answer3.innerText += `Psalms 25:6 `;
        answer4.innerText += `Psalms 1:1 `;
        correct_answer = 4;
    }
    if (randomQuestion == 5) {
        question.innerText = `More to be desired are they than gold, yea, than much fine gold: sweeter also than honey and the honeycomb.`;
        answer1.innerText += `Psalms 19:10  `;
        answer2.innerText += `Proverbs 30:29 `;
        answer3.innerText += `Lamentations 3:2 `;
        answer4.innerText += `Leviticus 5:8 `;
        correct_answer = 1;
    }
    if (randomQuestion == 6) {
        question.innerText = `We give thee thanks, O Lord God Almighty, which art, and wast, and art to come; because thou hast taken to thee thy great power, and hast reigned.`;
        answer1.innerText += `Romans 9:1  `;
        answer2.innerText += `Numbers 7:12 `;
        answer3.innerText += `Revelation 11:17 `;
        answer4.innerText += `Deuteronomy 3:7 `;
        correct_answer = 1;
    }
    if (randomQuestion == 7) {
        question.innerText = `For wrath killeth the foolish man, and envy slayeth the silly one.`;
        answer1.innerText += `Ezekiel 6:9 `;
        answer2.innerText += `Job 30:9 `;
        answer3.innerText += `Job 6:40 `;
        answer4.innerText += `Job 5:2 `;
        correct_answer = 4;
    }
    if (randomQuestion == 8) {
        question.innerText = `And so it is written, The first man Adam was made a living soul; the last Adam was made a quickening spirit. `;
        answer1.innerText += `Romans 9:8 `;
        answer2.innerText += `Genesis 15:3 `;
        answer3.innerText += `2 Corinthians 6:9 `;
        answer4.innerText += `1 Corinthians 15:45 `;
        correct_answer = 3;
    }
    if (randomQuestion == 9) {
        question.innerText = `So teach us to number our days, that we may apply our hearts unto wisdom. `;
        answer1.innerText += `Psalms 90:12 `;
        answer2.innerText += `Psalms 56:3 `;
        answer3.innerText += `Ecclesiastes 3:26 `;
        answer4.innerText += `Ecclesiastes 11:9 `;
        correct_answer = 1;
    }
    if (randomQuestion == 10) {
        question.innerText = `What shall we say then? Shall we continue in sin, that grace may abound? `;
        answer1.innerText += `Romans 6:1 `;
        answer2.innerText += `Romans 6:6 `;
        answer3.innerText += `Romans 6:12 `;
        answer4.innerText += `Romans 6:18 `;
        correct_answer = 1;
    }
    if (randomQuestion == 11) {
        question.innerText = `I would seek unto God, and unto God would I commit my cause:  Which doeth great things and unsearchable; marvellous things without number: `;
        answer1.innerText += `Job 5:8-9 `;
        answer2.innerText += `Job 23:6-7 `;
        answer3.innerText += `Job 13: 3-5 `;
        answer4.innerText += `Judges 24:6 `;
        correct_answer = 1;
    }
    if (randomQuestion == 12) {
        question.innerText = `He disappointeth the devices of the crafty, so that their hands cannot perform their enterprise. He taketh the wise in their own craftiness: and the counsel of the froward is carried headlong. `;
        answer1.innerText += `1 Corinthians 1:20 `;
        answer2.innerText += `1 Corinthians 3:5 `;
        answer3.innerText += `Job 5: 12-13 `;
        answer4.innerText += `Job 11: 7-8 `;
        correct_answer = 3;
    }
    if (randomQuestion == 13) {
        question.innerText = `Where is the wise? where is the scribe? where is the disputer of this world? hath not God made foolish the wisdom of this world? `;
        answer1.innerText += `1 Corinthians 3:8 `;
        answer2.innerText += `1 Corinthians 1:20 `;
        answer3.innerText += `Romans 5:8 `;
        answer4.innerText += `Romans 6:13 `;
        correct_answer = 2;
    }
    if (randomQuestion == 14) {
        question.innerText = `The people that walked in darkness have seen a great light: they that dwell in the land of the shadow of death, upon them hath the light shined. `;
        answer1.innerText += `Matthew 22:5 `;
        answer2.innerText += `Isaiah 6:5 `;
        answer3.innerText += `Matthew 11:14 `;
        answer4.innerText += `Isaiah 9:2 `;
        correct_answer = 4;
    }
    if (randomQuestion == 15) {
        question.innerText = `Whoso loveth instruction loveth knowledge: but he that hateth reproof is brutish. `;
        answer1.innerText += `Proverbs 6:5 `;
        answer2.innerText += `Proverbs 12:1 `;
        answer3.innerText += `Proverbs 24:6 `;
        answer4.innerText += `Proverbs 30:9 `;
        correct_answer = 2;
    }
    if (randomQuestion == 16) {
        question.innerText = `By me princes rule, and nobles, even all the judges of the earth.  I love them that love me; and those that seek me early shall find me. `;
        answer1.innerText += `Proverbs 2:5 `;
        answer2.innerText += `Proverbs 3:12 `;
        answer3.innerText += `Proverbs 5:16 `;
        answer4.innerText += `Proverbs 8:27 `;
        correct_answer = 3;
    }
    if (randomQuestion == 17) {
        question.innerText = `Surely I am more brutish than any man, and have not the understanding of a man.  neither learned wisdom, nor have the knowledge of the holy. `;
        answer1.innerText += `Proverbs 10:5-6 `;
        answer2.innerText += `Proverbs 20:16-18 `;
        answer3.innerText += `Proverbs 25:4-5 `;
        answer4.innerText += `Proverbs 30:2-3 `;
        correct_answer = 4;
    }
    if (randomQuestion == 18) {
        question.innerText = `For the living know that they shall die: but the dead know not any thing, neither have they any more a reward; for the memory of them is forgotten. `;
        answer1.innerText += `Ecclesiastes 3:14 `;
        answer2.innerText += `Ecclesiastes 9:5 `;
        answer3.innerText += `Psalms 46: 11 `;
        answer4.innerText += `Psalms 50:34 `;
        correct_answer = 2;
    }
    if (randomQuestion == 19) {
        question.innerText = `Cast thy bread upon the waters: for thou shalt find it after many days. `;
        answer1.innerText += `Proverbs 15:3 `;
        answer2.innerText += `Proverbs 20:19 `;
        answer3.innerText += `Ecclesiastes 11:1 `;
        answer4.innerText += `Ecclesiastes 5:13 `;
        correct_answer = 3;
    }
    if (randomQuestion == 20) {
        question.innerText = `Hast thou commanded the morning since thy days; and caused the dayspring to know his place; `;
        answer1.innerText += `Job 29:13 `;
        answer2.innerText += `Job 41:3 `;
        answer3.innerText += `Job 25:6 `;
        answer4.innerText += `Job 38:12 `;
        correct_answer = 4;
    }
    if (randomQuestion == 21) {
        question.innerText = `Doth the wild ass bray when he hath grass? or loweth the ox over his fodder? Can that which is unsavoury be eaten without salt? or is there any taste in the white of an egg? `;
        answer1.innerText += `Job 6:5-6 `;
        answer2.innerText += `Job 3:9-10 `;
        answer3.innerText += `Job 12:20-21 `;
        answer4.innerText += `Job 16:11-12 `;
        correct_answer = 1;
    }
    if (randomQuestion == 22) {
        question.innerText = `For vain man would be wise, though man be born like a wild ass's colt. `;
        answer1.innerText += `Job 19:21 `;
        answer2.innerText += `Job 11:12 `;
        answer3.innerText += `Job 10:6 `;
        answer4.innerText += `Job Job 4:15 `;
        correct_answer = 2;
    }
    if (randomQuestion == 23) {
        question.innerText = `But the eyes of the wicked shall fail, and they shall not escape, and their hope shall be as the giving up of the ghost. `;
        answer1.innerText += `Job 10:18 `;
        answer2.innerText += `Job 10:19 `;
        answer3.innerText += `Job 11:20 `;
        answer4.innerText += `Job 11:21 `;
        correct_answer = 3;
    }
    if (randomQuestion == 24) {
        question.innerText = `Man that is born of a woman is of few days, and full of trouble.  He cometh forth like a flower, and is cut down: he fleeth also as a shadow, and continueth not. `;
        answer1.innerText += `Job 30:29-30 `;
        answer2.innerText += `Job 25:16-17 `;
        answer3.innerText += `Job 19:28-29 `;
        answer4.innerText += `Job 14:1-2 `;
        correct_answer = 4;
    }
    if (randomQuestion == 25) {
        question.innerText = `And that no man might buy or sell, save he that had the mark, or the name of the beast, or the number of his name. `;
        answer1.innerText += `Revelation 10:19 `;
        answer2.innerText += `Revelation 13:17 `;
        answer3.innerText += `Revelation 16:18 `;
        answer4.innerText += `Revelation 16:19 `;
        correct_answer = 2;
    }
    if (randomQuestion == 26) {
        question.innerText = `Wisdom crieth without; she uttereth her voice in the streets:  She crieth in the chief place of concourse, in the openings of the gates: in the city she uttereth her words, saying,  How long, ye simple ones, will ye love simplicity? and the scorners delight in their scorning, and fools hate knowledge? `;
        answer1.innerText += `Proverbs 1:18-19 `;
        answer2.innerText += `Proverbs 1:20-21 `;
        answer3.innerText += `Proverbs 1:22-23 `;
        answer4.innerText += `Proverbs 1:24-25 `;
        correct_answer = 2;
    }
    if (randomQuestion == 27) {
        question.innerText = `Thou coveredst it with the deep as with a garment: the waters stood above the mountains. At thy rebuke they fled; at the voice of thy thunder they hasted away. `;
        answer1.innerText += `Job 28:8-9 `;
        answer2.innerText += `Job 40:25-26 `;
        answer3.innerText += `Psalm 80:19-20 `;
        answer4.innerText += `Psalm 104:6-7 `;
        correct_answer = 4;
    }
    if (randomQuestion == 28) {
        question.innerText = `And I will deliver thee out of the hand of the wicked, and I will redeem thee out of the hand of the terrible. `;
        answer1.innerText += `Jeremiah 15:21 `;
        answer2.innerText += `Ezekiel 29:6 `;
        answer3.innerText += `Psalms 58:12 `;
        answer4.innerText += `Deuteronomy 15:3 `;
        correct_answer = 1;
    }
    if (randomQuestion == 29) {
        question.innerText = `Have not I held my peace even of old, and thou fearest me not? `;
        answer1.innerText += `Isaiah 32:6 `;
        answer2.innerText += `Isaiah 57:11 `;
        answer3.innerText += `Jeremiah 30:5 `;
        answer4.innerText += `Jeremiah 46:2 `;
        correct_answer = 2;
    }
    if (randomQuestion == 30) {
        question.innerText = `Love... does not behave rudely, does not seek its own, is not provoked, thinks no evil; `;
        answer1.innerText += `Proverbs 23:2 `;
        answer2.innerText += `Proverbs 23:7 `;
        answer3.innerText += `1 Corinthians 13:5 `;
        answer4.innerText += `1 Corinthians 13:8 `;
        correct_answer = 3;
    }
    if (randomQuestion == 31) {
        question.innerText = `Search me, O God, and know my heart: try me, and know my thoughts `;
        answer1.innerText += `Psalm 139:23 `;
        answer2.innerText += `Psalms 108:16 `;
        answer3.innerText += `Psalms 148:38 `;
        answer4.innerText += `Psalms 42:5 `;
        correct_answer = 1;
    }
    if (randomQuestion == 32) {
        question.innerText = `Study to shew thyself approved unto God, a workman that needeth not to be ashamed, rightly dividing the word of truth `;
        answer1.innerText += `Romans 12:18 `;
        answer2.innerText += `2 Corinthians 9:12 `;
        answer3.innerText += `1 Timothy 6:8 `;
        answer4.innerText += `2 Timothy 2:15 `;
        correct_answer = 4;
    }
    if (randomQuestion == 33) {
        question.innerText = `He that sitteth in the heavens shall laugh: the Lord shall have them in derision. `;
        answer1.innerText += `Psalms 2:8 `;
        answer2.innerText += `Psalms 2:4 `;
        answer3.innerText += `Psalms 10:11 `;
        answer4.innerText += `Psalms 10:24 `;
        correct_answer = 2;
    }
    if (randomQuestion == 34) {
        question.innerText = `Say unto wisdom, Thou art my sister; and call understanding thy kinswoman: `;
        answer1.innerText += `Proverbs 10:9 `;
        answer2.innerText += `Proverbs 11:12 `;
        answer3.innerText += `Proverbs 7:4 `;
        answer4.innerText += `Proverbs 6:13 `;
        correct_answer = 3;
    }
    if (randomQuestion == 35) {
        question.innerText = `Woe unto him that saith to the wood, Awake; to the dumb stone, Arise, it shall teach! Behold, it is laid over with gold and silver, and there is no breath at all in the midst of it. `;
        answer1.innerText += `Habakkuk 2:19 `;
        answer2.innerText += `Jeremiah 10:14 `;
        answer3.innerText += `Jeremiah 11:12 `;
        answer4.innerText += `Habakkuk 3:6 `;
        correct_answer = 1;
    }
    if (randomQuestion == 36) {
        question.innerText = `Woe unto him that saith to the wood, Awake; to the dumb stone, Arise, it shall teach! Behold, it is laid over with gold and silver, and there is no breath at all in the midst of it. `;
        answer1.innerText += `Habakkuk 2:19 `;
        answer2.innerText += `Jeremiah 10:14 `;
        answer3.innerText += `Jeremiah 11:12 `;
        answer4.innerText += `Habakkuk 3:6 `;
        correct_answer = 1;
    }
    if (randomQuestion == 37) {
        question.innerText = `For the vision is yet for an appointed time, but at the end it shall speak, and not lie: though it tarry, wait for it; because it will surely come, it will not tarry. `;
        answer1.innerText += `Habakkuk 1:26 `;
        answer2.innerText += `Habakkuk 2:3 `;
        answer3.innerText += `Habakkuk 4:6 `;
        answer4.innerText += `Hebakkuk 2:15 `;
        correct_answer = 2;
    }
    if (randomQuestion == 38) {
        question.innerText = `For the preaching of the cross is to them that perish foolishness; but unto us which are saved it is the power of God. `;
        answer1.innerText += `1 Corinthians 1:18 `;
        answer2.innerText += `1 Corinthians 1:11 `;
        answer3.innerText += `Romans 8:6 `;
        answer4.innerText += `Romans 10:12 `;
        correct_answer = 1;
    }
    if (randomQuestion == 39) {
        question.innerText = `For it is written, I will destroy the wisdom of the wise, and will bring to nothing the understanding of the prudent. `;
        answer1.innerText += `1 Corinthians 1:14 `;
        answer2.innerText += `1 Corinthians 1:19 `;
        answer3.innerText += `Romans 9:6 `;
        answer4.innerText += `Romans 5:8 `;
        correct_answer = 2;
    }
    if (randomQuestion == 40) {
        question.innerText = `The Lord is not slack concerning his promise, as some men count slackness; but is longsuffering to us-ward, not willing that any should perish, but that all should come to repentance. `;
        answer1.innerText += `2 Peter 2:2 `;
        answer2.innerText += `2 Peter 2:1 `;
        answer3.innerText += `2 Peter 3:4 `;
        answer4.innerText += `2 Peter 3:9 `;
        correct_answer = 4;
    }
    if (randomQuestion == 41) {
        question.innerText = `But I say unto you which hear, Love your enemies, do good to them which hate you, `;
        answer1.innerText += `Matthew 16:8 `;
        answer2.innerText += `Mark 13:3 `;
        answer3.innerText += `Luke 6:27 `;
        answer4.innerText += `Matthew 14:3 `;
        correct_answer = 3;
    }
    if (randomQuestion == 42) {
        question.innerText = `A man shall not be established by wickedness: but the root of the righteous shall not be moved. `;
        answer1.innerText += `Proverbs 12:15 `;
        answer2.innerText += `Proverbs 12:3  `;
        answer3.innerText += `Proverbs 12:9 `;
        answer4.innerText += `Proverbs 13:4 `;
        correct_answer = 2;
    }
    if (randomQuestion == 43) {
        question.innerText = `“And lo a voice from heaven, saying, This is my beloved Son, in whom I am well pleased.” `;
        answer1.innerText += `Matthew 3:17  `;
        answer2.innerText += `Matthew 3:19  `;
        answer3.innerText += `Luke 3:21 `;
        answer4.innerText += `Luke 3:23 `;
        correct_answer = 1;
    }
    if (randomQuestion == 44) {
        question.innerText = `How long wilt thou sleep, O sluggard? when wilt thou arise out of thy sleep?   `;
        answer1.innerText += `Proverbs 5:18  `;
        answer2.innerText += `Proverbs 5:27  `;
        answer3.innerText += `Proverbs 6:7 `;
        answer4.innerText += `Proverbs 6:9 `;
        correct_answer = 4;
    }
    if (randomQuestion == 45) {
        question.innerText = `And seek the peace of the city whither I have caused you to be carried away captives, and pray unto the LORD for it: for in the peace thereof shall ye have peace.   `;
        answer1.innerText += `Jeremiah 29:7  `;
        answer2.innerText += `Jeremiah 32:3  `;
        answer3.innerText += `Jeremiah 35:19`;
        answer4.innerText += `Jeremiah 40:16 `;
        correct_answer = 1;
    }
    if (randomQuestion == 46) {
        question.innerText = `Dead flies cause the ointment of the apothecary to send forth a stinking savour: so doth a little folly him that is in reputation for wisdom and honour.   `;
        answer1.innerText += `Ecclesiastes 10:1  `;
        answer2.innerText += `Ecclesiastes 10:7  `;
        answer3.innerText += `Ecclesiastes 10:14  `;
        answer4.innerText += `Ecclesiastes 10:20 `;
        correct_answer = 1;
    }
    if (randomQuestion == 47) {
        question.innerText = `And I will put enmity between thee and the woman, and between thy seed and her seed; it shall bruise thy head, and thou shalt bruise his heel.   `;
        answer1.innerText += `Genesis 3:8  `;
        answer2.innerText += `Genesis 3:15  `;
        answer3.innerText += `Revelation 12:2  `;
        answer4.innerText += `Revelation 12:13  `;
        correct_answer = 2;
    }
    if (randomQuestion == 48) {
        question.innerText = `Thorns also and thistles shall it bring forth to thee; and thou shalt eat the herb of the field;   `;
        answer1.innerText += `Genesis 3:2  `;
        answer2.innerText += `Genesis 3:13  `;
        answer3.innerText += `Genesis 3:18  `;
        answer4.innerText += `Genesis 3:24  `;
        correct_answer = 3;
    }
    if (randomQuestion == 49) {
        question.innerText = `The grass withereth, the flower fadeth: but the word of our God shall stand for ever.   `;
        answer1.innerText += `Isaiah 40:8 `;
        answer2.innerText += `Isaiah 40:15  `;
        answer3.innerText += `Isaiah 40:31  `;
        answer4.innerText += `Isaiah 40:52  `;
        correct_answer = 1;
    }
    if (randomQuestion == 50) {
        question.innerText = `Let not mercy and truth forsake thee: bind them about thy neck; write them upon the table of thine heart:   `;
        answer1.innerText += `Proverbs 1:3 `;
        answer2.innerText += `Proverbs 2:3  `;
        answer3.innerText += `Proverbs 3:3  `;
        answer4.innerText += `Proverbs 4:3  `;
        correct_answer = 3;
    }
    if (randomQuestion == 51) {
        question.innerText = `But the very hairs of your head are all numbered   `;
        answer1.innerText += `Matthew 10:25 `;
        answer2.innerText += `Matthew 10:30  `;
        answer3.innerText += `Matthew 10:35  `;
        answer4.innerText += `Matthew 10:40  `;
        correct_answer = 2;
    }
    if (randomQuestion == 52) {
        question.innerText = `And GOD saw that the wickedness of man was great in the earth, and that every imagination of the thoughts of his heart was only evil continually.   `;
        answer1.innerText += `Genesis 8:3 `;
        answer2.innerText += `Genesis 8:6  `;
        answer3.innerText += `Genesis 6:5  `;
        answer4.innerText += `Genesis 6:7  `;
        correct_answer = 3;
    }
    if (randomQuestion == 53) {
        question.innerText = `He that walketh with wise men shall be wise: but a companion of fools shall be destroyed.   `;
        answer1.innerText += `Proverbs 10:20 `;
        answer2.innerText += `Proverbs 11:20  `;
        answer3.innerText += `Proverbs 12:20  `;
        answer4.innerText += `Proverbs 13:20  `;
        correct_answer = 4;
    }
    if (randomQuestion == 54) {
        question.innerText = `Though I speak with the tongues of men and of angels, but have not love, I have become sounding brass or a clanging cymbal.   `;
        answer1.innerText += `1 Corinthians 13:1  `;
        answer2.innerText += `1 Corinthians 13:3  `;
        answer3.innerText += `1 Corinthians 13:10  `;
        answer4.innerText += `1 Corinthians 13:13  `;
        correct_answer = 1;
    }
    
}

function draw_clock_red_ticker(x, y, width, height, degrees_second, degrees_minute, degrees_hour) {

    function second_hand() {
        // 1. Save the current state of the canvas context
        ctx.save();
        // 2. Move the canvas origin (0,0) to the center of where the rectangle will be
        ctx.translate(x + width/2, y + height/2);
        // 3. Rotate the canvas grid (Convert degrees to radians)
        ctx.rotate((degrees_second * Math.PI) / 180);
        // black shadow add
        ctx.shadowColor = "black";
        ctx.shadowBlur = 2;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;
        // 4. Draw the rectangle centered on the new (0,0) origin
        ctx.fillStyle = 'rgb(231, 14, 14)';
        ctx.fillRect(-width / 1.5, -height / 1.5, width, height/1.1);
        // black shadow remove
        ctx.shadowColor = "white";
        ctx.shadowBlur = 0;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;
        // 5. Restore the context to its original state so future drawings aren't rotated
        ctx.restore();
    }

    function minute_hand() {
        // 1. Save the current state of the canvas context
        ctx.save();
        // 2. Move the canvas origin (0,0) to the center of where the rectangle will be
        ctx.translate(x + width/2, y + height/2);
        // 3. Rotate the canvas grid (Convert degrees to radians)
        ctx.rotate((degrees_minute * Math.PI) / 180);
        // black shadow add
        ctx.shadowColor = "black";
        ctx.shadowBlur = 2;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;
        // 4. Draw the rectangle centered on the new (0,0) origin
        ctx.fillStyle = 'rgba(0, 0, 0, 0.8)';
        ctx.fillRect(-width / 2, -height / 2, width/2, height/1.6);
        // black shadow remove
        ctx.shadowColor = "white";
        ctx.shadowBlur = 0;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;
        // 5. Restore the context to its original state so future drawings aren't rotated
        ctx.restore();
    }

    function hour_hand() {
        // 1. Save the current state of the canvas context
        ctx.save();
        // 2. Move the canvas origin (0,0) to the center of where the rectangle will be
        ctx.translate(x + width/2, y + height/2);
        // 3. Rotate the canvas grid (Convert degrees to radians)
        ctx.rotate((degrees_hour * Math.PI) / 180);
        // black shadow add
        ctx.shadowColor = "black";
        ctx.shadowBlur = 2;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;
        // 4. Draw the rectangle centered on the new (0,0) origin
        ctx.fillStyle = 'rgba(0, 0, 0, 0.8)';
        ctx.fillRect(-width /2.5, -height / 2.5, width/2, height/1.8);
        // black shadow remove
        ctx.shadowColor = "white";
        ctx.shadowBlur = 0;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;
        // 5. Restore the context to its original state so future drawings aren't rotated
        ctx.restore();
    }


    function white_top_ticker_circle() {
        // inner white circle over lay over ticker
        var tick_circle_size = 2;
        ctx.beginPath();
        // x, y, radius, start point circumference, end point circumference
        ctx.arc(1282.5, 82.5, tick_circle_size, 0, 2 * Math.PI);
        ctx.fillStyle = 'rgb(255, 255, 255)';
        ctx.fill();  
        // ctx.strokeStyle = 'rgba(0, 0, 0, 0.9)';          // Set outline color
        ctx.lineWidth = 1;                     // Set outline thickness
        // ctx.stroke();
    }


    minute_hand();
    hour_hand();
    second_hand();
    white_top_ticker_circle();


}

var rotate_page_1_world = 0;
var rotate_page_1_friends = 0;
function rotate_world_and_friend_challenge () {
    


    const rotate_world = document.getElementById('choice1');
    const rotate_friends = document.getElementById('choice3');

    rotate_page_1_world += 1;
    rotate_page_1_friends += 0.01;
    const degree_friends_can_rotate_up = 14;

    rotate_world.style.transform = `rotate(${rotate_page_1_world}deg)`;
    rotate_friends.style.transform = `rotate(${Math.sin(rotate_page_1_friends) * degree_friends_can_rotate_up}deg)`;
}

var snow_x_pos = [];
var snow_y_pos = [];
var snow_x_speed = [];
var snow_y_speed = [];
function let_it_snow () {
    const date = new Date();
    const month = date.getMonth();
    // maximum amount of snow that is allowed to appear on the screen
    const amount_of_snow_allowed = 100;
    const end_of_screen = canvas.width;
    const start_of_screen = 0;
    var random_x_speed = 0;
    var random_y_speed = 0;
    // fastest the snow can fall
    const max_snow_speed_allowed = 4;
    // slowest that the snow can fall
    const min_snow_speed_allowed = 0.5;
    const bottom_of_screen = canvas.height;
    
    function choose_random_snow_speed() {
        /** Alright so the way Math.random() works is by default it is range 0 to whatever you multiply it to, in our
         * case it is max_snow_speed_allowed, let's say that max_snow_speed_allowed equals 8, so it is range 0 to 8,
         *  then max_snow_speed_allowed is max_snow_speed_allowed
         * negated divided by 2 so it will be -4, so range 0 to 8 minus 4 is range -4 to positive 4
         */
        random_x_speed = ((Math.random() * max_snow_speed_allowed) + ((max_snow_speed_allowed * -1)/2));
        random_y_speed = ((Math.random() * max_snow_speed_allowed) + 0);
        while (random_x_speed == 0 || random_y_speed <= min_snow_speed_allowed) {
            // if any of the speeds equal zero, choose again
            choose_random_snow_speed();
        }
    }
    function draw_all_snow(index) {
         // inner white circle over lay over ticker
        const snow_size = 4;
        ctx.beginPath();
        // x, y, radius, start point circumference, end point circumference
        ctx.arc(snow_x_pos[index], snow_y_pos[index], snow_size, 0, 2 * Math.PI);
        ctx.fillStyle = 'rgba(255, 255, 255,0.4)';
        ctx.fill();  
        // ctx.strokeStyle = 'rgba(0, 0, 0, 0.9)';          // Set outline color
        ctx.lineWidth = 1;                     // Set outline thickness
        // ctx.stroke();
    }

    // ORIGINAL was month >= 10 || month <= 1 because month in JavaScript goes from 0 to 11
    if (month >= 10 || month <= 1) {
        /* IMPORTANT: only if the month is November, December, January, and February, then it can snow */
        if (snow_x_pos.length < amount_of_snow_allowed) {
            for (let i = 0; i < amount_of_snow_allowed; i++) {
                choose_random_snow_speed();
                // randomly set initial snows' x positions all over the place
                snow_x_pos.push(((Math.random() * end_of_screen) + start_of_screen));
                // randomly set initial snows' y positions above the top of the screen
                snow_y_pos.push((Math.random() * canvas.height) * -1);
                snow_x_speed.push(random_x_speed);
                snow_y_speed.push(random_y_speed);
            }
        }

        // change their positions
        for (let i = 0; i < amount_of_snow_allowed; i++) {
            snow_x_pos[i] += snow_x_speed[i];
            snow_y_pos[i] += snow_y_speed[i];

            // if snow goes below the screen height, reset it on top of the screen randomly
            if (snow_y_pos[i] > bottom_of_screen) {
                snow_y_pos[i] = ((Math.random() * canvas.height) * -1);
                snow_x_pos[i] = ((Math.random() * end_of_screen) + start_of_screen);
            }
            draw_all_snow(i);
        }
        // console.log(snow_y_pos)
    }
}


function drawGame(time_alloted_for_each_game) {
    
    
    draw_Background();
    
    if (home_page == 1) {
        challenge_selector_display();
        titleText();
        friendsBoard();
        onlineDisplay();
        myScoresDisplay();
        displayLevels();
        otherTextDisplay();
        myBibletar();
        extra_info_and_images();
        rotate_world_and_friend_challenge();
    } else if (home_page == 2) {
        connectPlayers();
        /** declared loadingbox inside connectPlayers() function, that way it doesn't go on top
         * of the box that says connect players on computers with smaller screen dimensions
        */
       // loadingBox();
       myBibletar();
    } else if (home_page == 3) {
        draw_All_Players();
        display_Game_Time(60);
        questions_background();
        if (kicked_out == true && game_finished == false) {
            spectatorMode();
        } else {
            if ((time_alloted_for_each_game - timer) <= 60 && ((time_alloted_for_each_game - timer) > 0)) {
                questions_Display();
                you_did_not_enter_a_value();
            }
        }
        if (game_finished == true) {
            broadcast_game_is_over(60);
        }
        if ((time_alloted_for_each_game - timer) > 60) {
            tell_players_to_get_ready();
        }
    } else if (home_page == 4) {
        show_results();
    }

    if (home_page == 4) {
        displayMouseX_and_MouseY(1000, 35);
    } else {
        displayMouseX_and_MouseY(20, canvas.height - 20);
    }

    show_or_hide_html_elements(60);
    start_timer();
    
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
    drawGame(60);
    /** All that requestAnimationFrame does it create a forever loop that can help me make
     * games or animations also, you can't control the fps it specifically hooked to match your
     * monitor's physical refresh rate
     */
    requestAnimationFrame(gameLoop);
}

/** Inititalize Dimensions on load */
gameLoop();

// console.log(ctx);