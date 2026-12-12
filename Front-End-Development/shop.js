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

const canvas = document.getElementById('myCanvas');
const ctx = canvas.getContext('2d');
var i_am_a_developer = false;
const bibletar_title = document.getElementById('bibletar-title');
// const bibletar_sub_section = document.getElementById('bibletar-sub-section');
// const boy_or_girl = document.getElementById('boy-or-girl');
const top_border = 90;
const side_border = 2;
let mouseX = 0;
let mouseY = 0;
var my_pixels_height = 300;
var my_pixels_width = my_pixels_height*1.2;

var box_x_pos = 1;
var gameOn = false;
var bibletar_maker_page = 1;
var i_am_a_boy = false;
var i_am_a_girl = false;
var i_have_enough_money = false;
var my_cash = 0;
var my_name = "Unknown Player";
const shop_page_background_mens_or_womens = document.getElementById('shop_background');

/** Remember that eyes has 2 component, eyes and eyebrows 
 * also the first element in the array tells us whether it is a boy or a girl namely 1 or 2
 * therefore the length of current_bibletar should be 11
 * once I get my own reliable server I'll set the array for current_bibletar to the specific data
 * set within the user's account object
*/


/**I call this the saved_bibletar_hack, because initially I had so many work arounds, there was a glitch
 * where it only showed my saved bibletar after I left the shop and went back in again, instead of it 
 * appearing on the first go. Now I call it the saved_bibletar_hack, because I fixed that glitch, it's
 * only a problem here in the shop since I have two types, the current_bibletar and the old_bibletar, but
 * it won't be a problem anywhere else since I just used old_bibletar in other places, the current_bibletar
 * kind of helps me keep track of whether the player is just testing things out, but in case they don't want
 * to save what they've done they can always revert to the old_bibletar
 */
var current_bibletar = [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1];
const saved_bibletar_hack = JSON.parse(localStorage.getItem('old_bibletar'));
if(saved_bibletar_hack) {
        current_bibletar = saved_bibletar_hack;
    } else {
        current_bibletar = [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1];
    }

var test_array_of_arrays = [
    [1, 2, 3],
    [1, 2, 3],
    [1, 2, 3]

];

var bibletar_background = current_bibletar[1];
var bibletar_face = current_bibletar[2];
var bibletar_shirt = current_bibletar[3];
var bibletar_glasses = current_bibletar[4];
var bibletar_hats = current_bibletar[5];
var bibletar_eyes = current_bibletar[6];
var bibletar_eyebrows = current_bibletar[7];
var bibletar_nose = current_bibletar[8];
var bibletar_mouth = current_bibletar[9];
var bibletar_hair = current_bibletar[10];
/**old_bibletar stores the old one, meaning that if the users doesn't save their
 * bibletar it will revert to the old one
 */

/**Each layer represents each bibletar part thing, remember to keep orders, that's important
 * very soon, we'll be pulling this information from your account once we get a reliable server, each number
 * is important as it represents the number inside the image eg(./images/backgrounds4.svg)
 * there should be 10 rows, the columns depend on how much stuff you've acquired
 * 1. background
 * 2. face
 * 3. shirt
 * 4. glasses
 * 5. hats
 * 6. eyes
 * 7. eyebrows
 * 8. noses
 * 9. mouths
 * 10. hair
 */
var acquired_stuff_closet = [
    /**I hope you are aware, that these numbers aren't always going to be consecutive, these numbers represent
     * the number before ".svg" in reference to the name of the file for the image eg. "background5.svg" or
     * "hats_men46.svg" or "mouths_women6.svg" these numbers are crucial to helping us know what image
     * we are working with, and each row has important data sets for each image, look ABOVE for REFERENCE!!
     * row 1 is for the backgrounds, row 2 is for the face colors, row 3 is for the shirts...
     * can't wait till I get to use splice and slice on my arrays
     */
    [1, 2, 3],
    [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16],
    [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14],
    [1, 2, 3],
    [1, 2, 3],
    [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30],
    [1, 2, 3, 4, 5, 6, 7],
    [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100, 101, 102, 103, 104],
];

/**Most of the rows here won't be used because you can only buy 4 different types of things in the shop
 * backgrounds, shirt, glasses, and hats, but we need the extra rows to align with placements because
 * keying and numbering is essential in data reading, even if we don't use it, doesn't mean we shouldn't
 * have the placements set
 */
var not_acquired_stuff_shop = [
    [4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60],
    [0, 0, 0],
    [15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100, 101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 112, 113, 114, 115, 116, 117, 118, 119, 120, 121, 122, 123, 124, 125, 126, 127, 128, 129, 130],
    [4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63],
    [4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38 , 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100, 101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 112, 113, 114, 115, 116, 117, 118, 119, 120, 121, 122, 123, 124, 125, 126, 127, 128, 129, 130, 131, 132, 133, 134, 135, 136, 137, 138, 139, 140, 141, 142, 143, 144, 145, 146, 147, 148, 149, 150, 151, 152, 153, 154, 155, 156, 157, 158, 159, 160, 161, 162, 163, 164, 165, 166, 167, 168, 169, 170, 171, 172, 173, 174, 175, 176, 177, 178, 179, 180, 181, 182, 183, 184, 185, 186, 187, 188, 189, 190, 191, 192, 193, 194, 195, 196, 197, 198, 199, 200, 201, 202, 203, 204, 205, 206, 207],
    [0, 0, 0],
    [0, 0, 0],
    [0, 0, 0],
    [0, 0, 0],
    [0, 0, 0],
];
/* this is because since our maker has some section off bibletar stuff that are more than others some aren't 
changed at all and they still exist at the end, so in order to make them go away, I have to at least replace 
it with something, like nothing!! Nothing can sometimes mean NaN, well at least in my website
LOL Well at least until I can figure out a more effective way of doing it*/
var changeAll = 500;

/** I'm changing protocols here, my_bibletar_svg is used for other sections of Bible.io apart for
 * in the shop, instead of keep tracking of three different variables outside of the shop such as
 * acquired_stuff_closet and not_acquired_stuff_shop and old_bibletar
 */
var my_bibletar_svg = [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1];
var old_bibletar = [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1];

var img_background = new Image();
img_background.src = "./images/background1.svg"; // Set source URL
img_background.alt = "background image";

/* face_men0 is for for the male robot and face_women0 is for the female robot, also I am not 
including freckles on the face but might do that as a separate bibletar part later, 
male robot necks for men is larger than the female robot necks, because in real life, males necks
are always slighter thicker then female necks, boy thicker, girl neck thinner, but just by a bit */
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


/* Being able to copy and paste text by using HTML is super important, especially when the text is super long,
that's one thing I like about HTML. As well as it's the core foundation to building websites. */
var front_page_text = [];

/**It is important the we do NOT use closet_section for shop_section because you can't
 * buy skin colors in the shop_section, so they are not the same thing
 */
var closet_section = 1;
var shop_section = 1;
var item_clicked = 1;

var item_bought = 0;

const sound_cash_kaching = new Audio();
sound_cash_kaching.src = "./sounds/cash_ringer_by_universfield_pixabay.mp3";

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

function wipeOutEntireScreen() {
    ctx.clearRect(0,0, canvas.width, canvas.height);

    /**OLD CODE, DON'T ERASE FOR REFERENCE THERE ARE 2 WAYS TO MAKE HTML TEXT DISAPPEAR ONE IS THE METHOD DOWN
     * HERE BY USING THE CONST AND ACCESSING IT WITH DOCUMENT.GETELEMENTBYID(''); OR BY ACCESSING THE DISPLAY
     * FROM CSS AND CHANGING IT FROM BLOCK TO NONE
     */
    // if (gameOn != false) {
    //     // When I keep erasing and rewriting it, I can't copy and paste the text
    //     bibletar_title.innerText = '';
    //     boy_or_girl.innerText = '';
    //     // bibletar_sub_section.innerText = '';
    // }
}
function save_Data_to_Local_or_Session_Storage() {
    localStorage.setItem('old_bibletar', JSON.stringify(old_bibletar));
    localStorage.setItem('acquired_stuff_closet', JSON.stringify(acquired_stuff_closet));
    localStorage.setItem('not_acquired_stuff_shop', JSON.stringify(not_acquired_stuff_shop));

}

localStorageAndSessionStorageData();
function localStorageAndSessionStorageData () {
    /** I use this function to read out my local and Session Storage Data */
    const savedName = localStorage.getItem('my_name');
    /**Important Note, saved_bibletar, saved_acuired, and saved_not_acquried are still USEFUL and NEEDED
     * in the SHOP, just not outside of the shop
     */
    const saved_bibletar = JSON.parse(localStorage.getItem('old_bibletar'));
    const saved_bibletar_svg = JSON.parse(localStorage.getItem('my_bibletar_svg'));
    const saved_acquired = JSON.parse(localStorage.getItem('acquired_stuff_closet'));
    const saved_not_acquired = JSON.parse(localStorage.getItem('not_acquired_stuff_shop'));
    const saved_cash = JSON.parse(localStorage.getItem('my_cash'));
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

    if(saved_bibletar) {
        old_bibletar = saved_bibletar;
    } else {
        // do nothing, has already been created to default
    }

    if(saved_bibletar_svg) {
        my_bibletar_svg = saved_bibletar_svg;
    } else {
        // do nothing, has already been created to default
    }

    if(saved_acquired) {
        acquired_stuff_closet = saved_acquired;
    } else {
        // do nothing, has already been created to default
    }

    if(saved_not_acquired) {
        not_acquired_stuff_shop = saved_not_acquired;
    } else {
        // do nothing, has already been created to default
    }

    if (saved_cash) {
        my_cash = saved_cash;
    } else {
        // do nothing, has already been created and set to default
    }
}

function update_bibletar_svg_numbers() {
    /** I don't want to store 3 separate variables to keep track of anyone's or even my
     * own bibletar make up OUTSIDE OF THE SHOP, NOTE, it is still important for me to
     * keep track of these thre variables in the SHOP, but not outside of the SHOP,
     *  it's way to stressful, when I can just do that with one variable.
     * Before I used to keep track of acquired_stuff_closet and not_acquired_stuff_shop as
     * well as old_bibletar in other sections of Bible.io when it is actually only needed in the
     * shop, before I leave the shop, that should be saved locally that way I can just use one
     * variable to know what the make up for the bibletar is
     */

    var combined_array_of_arrays = [];

    for (let i = 0; i < 10; i++) {
        combined_array_of_arrays.push(acquired_stuff_closet[i].concat(not_acquired_stuff_shop[i]));
        // console.log(acquired_stuff_closet[i].concat(not_acquired_stuff_shop[i]));
    }

    for (let i = 0; i < 11; i++) {
        if (i == 0) {
            // tells me whether the player is a boy or girl
            my_bibletar_svg[i] = old_bibletar[i];
        } else {
            // gives me the svg number files
            /** There is supposed to be a minus 1 behind old_bibletar[i], the reason being, which
             * I forgot, was because indexes start at 0, not 1, I always keep making that mistakes
             */
            my_bibletar_svg[i] = combined_array_of_arrays[i-1][old_bibletar[i] - 1]

        }
    }

    // once I update it, I must save it
    // console.log(my_bibletar_svg[8]);
    localStorage.setItem('my_bibletar_svg', JSON.stringify(my_bibletar_svg));

}

function mouseDetections() {
    document.addEventListener("click", function (event) {
        if (bibletar_maker_page == 2 ) {
        // Save and Exit
        if (mouseX > 1127 && mouseX < 1330 && mouseY < (83 + 610) && mouseY > (53 + 610)) {
            bibletar_maker_page = 1;
            i_am_a_boy = false;
            i_am_a_girl = false;
            /** If I do this it seems like I am creating a pointer, which is bad, because
             * it will always update, so I have to use a for loop and update each element automatically
            old_bibletar = current_bibletar
             */
            for(let i = 0; i < current_bibletar.length; i++) {
                old_bibletar[i] = current_bibletar[i];
            }
            save_Data_to_Local_or_Session_Storage();
        }
        // Leave or Cancel
        if (mouseX > 979 && mouseX < 1110 && mouseY < (83 + 610) && mouseY > (53 + 610)) {
            bibletar_maker_page = 1;
            i_am_a_boy = false;
            i_am_a_girl = false;
            // current_bibletar = old_bibletar;
            for(let i = 0; i < current_bibletar.length; i++) {
                current_bibletar[i] = old_bibletar[i];
            }
        }
    }
    // Open SHOP
    if (bibletar_maker_page == 2) {
        if (mouseX > 1080 && mouseX < 1330 && mouseY < 564 && mouseY > 496) {
            bibletar_maker_page = 3;
        }
    }
    // Leave SHOP
    if (bibletar_maker_page == 3) {
        if (mouseX > 1127 -350 && mouseX < 1330 -350 && mouseY < 83 && mouseY > 53) {
            bibletar_maker_page = 2;
            updateIndividualBibletarChoosers();
        }
        /**the current bibletar will equal the old bibletar, but the new stuff you 
         * bought will be brought into your closet
         */
        // current_bibletar = old_bibletar;
        for(let i = 0; i < current_bibletar.length; i++) {
                current_bibletar[i] = old_bibletar[i];
            }
    }
    /**This is very IMPORTANT, because usually the opposite is happening, anytime
     * you leave the Bibletar Maker Closet or shop you must update the current_bibletar, 
     * you must called updateIndividualBibletarChoosers();
     * but it must happen after everything above it get set to the right data
     */
    if (bibletar_maker_page == 1) {
        updateIndividualBibletarChoosers();
    }
    });
}

function updateIndividualBibletarChoosers () {
    bibletar_background = old_bibletar[1];
    bibletar_face = old_bibletar[2];
    bibletar_shirt = old_bibletar[3];
    bibletar_glasses = old_bibletar[4];
    bibletar_hats = old_bibletar[5];
    bibletar_eyes = old_bibletar[6];
    bibletar_eyebrows = old_bibletar[7];
    bibletar_nose = old_bibletar[8];
    bibletar_mouth = old_bibletar[9];
    bibletar_hair = old_bibletar[10];
}
function updateCurrentBibletarCodeNumber() {
    if (i_am_a_boy == true) {
        current_bibletar[0] = 1;
    } else {
        if (i_am_a_girl == true) {
            current_bibletar[0] = 2;
        }
    }

    current_bibletar[1] = bibletar_background;
    current_bibletar[2] = bibletar_face;
    current_bibletar[3] = bibletar_shirt;
    current_bibletar[4] = bibletar_glasses;
    current_bibletar[5] = bibletar_hats;
    current_bibletar[6] = bibletar_eyes;
    current_bibletar[7] = bibletar_eyebrows;
    current_bibletar[8] = bibletar_nose;
    current_bibletar[9] = bibletar_mouth;
    current_bibletar[10] = bibletar_hair;
}
/* this important because it is only when items are clicked that this seems to happen but not when
the player switches rooms from boy to girl */
function updateAllImageReferences() {
    // delete_and_add_images_and_sometimes_cells();
    /*starting backwards so it appears to start on the backgrounds always, I need to update it again
    to make sure all the image references for boys and girls are correct, not just when I select
    a bibletar part, that means switching from background, to face color, or to shirt, glasses, or 
    something else */
    for (let i = 10; i >= 1; i--) {
        updateClosetSection(i);
        updateShopSection(i);
    }
}

function delete_and_add_images_and_sometimes_cells () {
    /** WELL LET'S BE HONEST WITH OURSELVES, MOST OF THE CODE SHOULD WORK, BUT THE PART WEAR I
     * ADD THE ONCLICK FUNCTION CALL DOESN'T WORK, THAT'S WHY I AM ABANDONNING THIS FOR NOW, IT ISN'T WORKING
     * I LOOKED ONLINE, AND EVERYTHING EVERYONE SAID WAS A BUNCH OF LIES, BECAUSE NONE OF IT WORKS
     */


    /**before, I had extra spots such as NaN displays and etc. Those things
     * don't need to be displayed to the user, so in order to counter for the extra images and cells
     * made in the shop.html files, I am going to delete everything and only add things based on the actual
     * lengths of the acquired and not acquired stuff
     */

    /** this is for the closet section */
    // first of all I have to delete everything except for the header
    // const closet_table = document.getElementById("choose_bibletar_stuff");

    // 1. Select the specific table using its ID
    const closet_table = document.getElementById("choose_bibletar_stuff");
    // 2. Find all 'td' and 'th' elements inside that table and remove them
    closet_table.querySelectorAll("td").forEach(cell => cell.remove());

    let image_count = 1;

    // const closet_section_body 
    const top_closet_tr = document.createElement('tr');

    for (let i = 0; i < 4; i++) {
        const top_closet_td = document.createElement('td');
        const top_closet_img = document.createElement('img');
    
        // top_closet_td.onclick = item_Chosen(image_count);
        // top_closet_td.addEventListener("click", item_Chosen(image_count));
        // top_closet_td.setAttribute("onclick", "item_Chosen(1);");

        // top_closet_td.onclick = function() {
        //     item_Chosen(image_count);
        // };
    
        top_closet_img.src = 'https://example.com'; // Replace with your image URL
        top_closet_img.alt = 'Description of image';
        top_closet_img.width = 100; // Optional layout sizing
    
        // 4. Nest the elements in reverse order
        top_closet_td.appendChild(top_closet_img); // Put the image inside the <td>
        top_closet_tr.appendChild(top_closet_td);  // Put the <td> inside the <tr>
        image_count += 1;
    }

    // 5. Append the completed row to your existing HTML table body
    document.querySelector('#choose_bibletar_stuff tbody').appendChild(top_closet_tr);

    /** this is for the eyebrows section, it was originally eyebrows, that might change, in case you get
     * confused, it's inside the closet section, but it is the 2nd table at the bottom middle, under our
     * main table
     */


    /** this is for the shop section */
}

/* Needs to be called at least once before requestanimationframe(gameLoop); is called in order to 
allow NaN to receive their places for images */
updateClosetSection(1);
function updateClosetSection (closet_section_html) {
    // CHANGE CLOSET SECTION
    closet_section = closet_section_html;


    /** Colors changed when closet selector is clicked */
    const head_color_display = document.querySelectorAll('#bibletar_designs td');
    head_color_display.forEach((td, index)=> {
        /** I have these 2 if statements because shop_section_html isn't completely consecutive following
         * with the buttons, it goes 1,3,4,5,6,7,8,9,10 but not consecutively with the button
         */
        const pressed_color = 'rgb(255, 255, 255)';
        const not_pressed_color = 'rgb(206, 206, 206)';
        if (index < 6) {
            // background to eyes, does NOT include eyebrows
            if((index + 1) == closet_section_html) {
                // background
                td.style.backgroundColor = pressed_color;
                // th.style.display.backgroundColor = "green";
            } else {
                td.style.backgroundColor = not_pressed_color;
            }
        }
        if (index == 6) {
            // nose
            if((index + 2) == closet_section_html) {
                // background
                td.style.backgroundColor = pressed_color;
                // th.style.display.backgroundColor = "green";
            } else {
                td.style.backgroundColor = not_pressed_color;
            }
        }
        if (index >= 7 && index <= 8) {
            // mouths to boys' hair
            if((index + 2) == closet_section_html) {
                // background
                td.style.backgroundColor = pressed_color;
                // th.style.display.backgroundColor = "green";
            } else {
                td.style.backgroundColor = not_pressed_color;
            }
        }
        if ((index + 2) == 11) {
            // girls' hair
            if((index + 1) == closet_section_html) {
                // background
                td.style.backgroundColor = pressed_color;
                // th.style.display.backgroundColor = "green";
            } else {
                td.style.backgroundColor = not_pressed_color;
            }
        }
        // console.log(index);
    })



    // CHANGES IMAGES DISPLAY IN CLOSET SECTION WHEN DIFFERENT SECTION IS CHOSEN
    const images = document.querySelectorAll('#choose_bibletar_stuff img');
    const td_containers = document.querySelectorAll('#choose_bibletar_stuff td');

    var newSources = [];
    /*NO 's' after men!!!! Also it is just background, eyes, noses, and mouths that don't differ that
    are the same for both men and women or (boys and girls)
    Look I had to add EYEBROWS because if you look at the original call in the function it goes up to 10
    so I got to account for that even if I am not going to use it*/
    var bibletar_stuff_part = ['background', 'face_men', 'shirt_men', 'glasses_men', 'hats_men', 'eyes', 'eyebrows_men','noses', 'mouths_men', 'hair_men'];
    if(i_am_a_girl == true) {
        for (let i = 0; i < bibletar_stuff_part.length; i++) {
            // remember the difference != is loose != is strong
            // as long as it's not background, eyes, or nose change property for women
            if (i != 0 || i != 5 || i!= 7) {
                if (i == 1) {
                    bibletar_stuff_part[i] = 'face_women';
                }
                if (i == 2) {
                    bibletar_stuff_part[i] = 'shirt_women';
                }
                if (i == 3) {
                    bibletar_stuff_part[i] = 'glasses_women';
                }
                if (i == 4) {
                    bibletar_stuff_part[i] = 'hats_women';
                }
                if (i == 6) {
                    bibletar_stuff_part[i] = 'eyebrows_women';
                }
                if (i == 8) {
                    bibletar_stuff_part[i] = 'mouths_women';
                }
                if (i == 9) {
                    bibletar_stuff_part[i] = 'hair_women';
                }
            }
        }
    }

    var j = 0;
    while (newSources.length < acquired_stuff_closet[closet_section-1].length) {
        /* also I did [closet_section - 1] because the real one starts from 1 but arrays start from zero
        so I have to subtract one for it to align*/
        newSources.push("./images/" + bibletar_stuff_part[closet_section - 1] + acquired_stuff_closet[closet_section-1][j] + ".svg");
        // console.log("j: " + j);
        j+= 1;
        // console.log(acquired_stuff_closet[closet_section-1].length);
    } 
    while (j < changeAll) {
        /* if it is labeled NaN it just means that it should be invisible and that you haven't acquired this 
        image yet, or it should be unavailable*/
        newSources.push("NaN");
        j+=1;
    }

    // console.log(acquired_stuff_closet[closet_section_html - 1].length);
    images.forEach((img, index)=> {
        if(newSources[index]) {
            // sets the images to the right sources
            img.src = newSources[index];
            img.alt = newSources[index];
            // console.log("newSources[index]: " +  newSources[index]);
        }
    });
    // getting rid of the actual td cell holder as well
    var tr_length = 4;
    td_containers.forEach((td, index)=> {
        if(newSources[index]) {
            /* hides no image display, when there is no image that is supposed to be displayed, 
            targets td the outer cell instead of the inner img, more accurate, saves more real time background space
            then just targetting the img cell */
            if ((index + 1) > Math.ceil((acquired_stuff_closet[closet_section_html - 1].length))) {
                td.style.display = "none";
            } else {
                /** A td cell's default style display is "table-cell" NOT block */
                td.style.display = "table-cell";
            }
        }
    });
}
/* Needs to be called at least once before requestanimationframe(gameLoop); is called in order to 
allow NaN to receive their places for images */
updateShopSection(1);
function updateShopSection (shop_section_html) {
    // CHANGE SHOP SECTION
    shop_section = shop_section_html


    /** Colors change when shop selectors are chosen  */
    const head_color_display = document.querySelectorAll('#shop-stuff-header th');
    head_color_display.forEach((th, index)=> {
        /** I have these 2 if statements because shop_section_html isn't completely consecutive following
         * with the buttons, it goes 1,3,4,5
         */
        var color_to_use;
        if (i_am_a_boy == true) {
            color_to_use = 'rgb(84, 138, 255)';
        } else {
            if (i_am_a_girl == true) {
                color_to_use = 'rgb(163, 3, 166)'
            }
        }
        const pressed_color = 'rgb(107, 107, 107)';
        const not_pressed_color = color_to_use;
        if (index == 0) {
            if((index + 1) == shop_section_html) {
                // background
                th.style.backgroundColor = pressed_color;
                // th.style.display.backgroundColor = "green";
            } else {
                th.style.backgroundColor = not_pressed_color;
            }
        }
        if (index > 0) {
            if((index + 2) == shop_section_html) {
                // background
                th.style.backgroundColor = pressed_color;
                // th.style.display.backgroundColor = "green";
            } else {
                th.style.backgroundColor = not_pressed_color;
            }
        }
        // console.log(index);
    })



    // CHANGES IMAGES DISPLAY IN SHOP SECTION WHEN DIFFERENT SECTION IS CHOSEN
    const td_images_sources = document.querySelectorAll('#choose_shop_stuff img');
    const td_images_and_cost = document.querySelectorAll('#choose_shop_stuff td');
    const costs_display = document.querySelectorAll('#costs_of_items td');
    const putting_on_items = document.querySelectorAll('#buy_and_try_items td');

    var newSources = [];
    /*NO 's' after men!!!! Also it is just background, eyes, noses, and mouths that don't differ that
    are the same for both men and women or (boys and girls)
    Look I had to add EYEBROWS because if you look at the original call in the function it goes up to 10
    so I got to account for that even if I am not going to use it*/
    var bibletar_stuff_part = ['background', 'face_men', 'shirt_men', 'glasses_men', 'hats_men', 'eyes', 'eyebrows_men','noses', 'mouths_men', 'hair_men'];
    if(i_am_a_girl == true) {
        for (let i = 0; i < bibletar_stuff_part.length; i++) {
            // remember the difference != is loose != is strong
            // as long as it's not background, eyes, or nose change property for women
            if (i != 0 || i != 5 || i!= 7) {
                if (i == 1) {
                    bibletar_stuff_part[i] = 'face_women';
                }
                if (i == 2) {
                    bibletar_stuff_part[i] = 'shirt_women';
                }
                if (i == 3) {
                    bibletar_stuff_part[i] = 'glasses_women';
                }
                if (i == 4) {
                    bibletar_stuff_part[i] = 'hats_women';
                }
                if (i == 6) {
                    bibletar_stuff_part[i] = 'eyebrows_women';
                }
                if (i == 8) {
                    bibletar_stuff_part[i] = 'mouths_women';
                }
                if (i == 9) {
                    bibletar_stuff_part[i] = 'hair_women';
                }
            }
        }
    }

    var j = 0;
    while (newSources.length < not_acquired_stuff_shop[shop_section-1].length) {
        /* also I did [closet_section - 1] because the real one starts from 1 but arrays start from zero
        so I have to subtract one for it to align*/
        newSources.push("./images/" + bibletar_stuff_part[shop_section - 1] + not_acquired_stuff_shop[shop_section-1][j] + ".svg");
        j+= 1;
    } 
    while (j < changeAll) {
        newSources.push("NaN");
        j+=1;
    }

    td_images_sources.forEach((img, index)=> {
        if(newSources[index]) {
            img.src = newSources[index];
            img.alt = newSources[index];
        }
    });


    /** The trick to getting rid of all of the space 100% is by targeting the outer cell which is td
     * instead of just the inner cells known as img
     */
    td_images_and_cost.forEach((td, index)=> {
        if(newSources[index]) {
            // hides no image and cost display, when there is no image or cost that is supposed to be displayed
            if ((index + 1) > (not_acquired_stuff_shop[shop_section_html - 1].length) *2) {
                td.style.display = "none";
            } else {
                /** A td cell's default style display is "table-cell" */
                td.style.display = "table-cell";
            }
        }
    });

    costs_display.forEach((td, index)=> {
        if(!(index % 2 == 0)) {
            /** index divided by 2, since it's every second td cell, the first cell is for 
             * the image display, the second cell is for the cost display
             * and Math.ceil because index should be a whole number, and it should always
             * be rounded up, I changed it from being completely consecutive to keeping the original
             * consecutivep place of the svg file. The higher the svg number of the image or (bibletar part) the
             * more it costs
             */
            td.textContent = "Cost: $" + ((cost_of_item_html * not_acquired_stuff_shop[shop_section - 1][(Math.ceil((index/2) - 1))]));
        }
    })

    putting_on_items.forEach((td, index)=> {
        // hides no button display, when there is no button that is supposed to be displayed, namely "try" and "buy"
        if ((index + 1) > ((not_acquired_stuff_shop[shop_section_html - 1].length) * 2)) {
            td.style.display = "none";
        } else {
            /** A td cell's default style display is "table-cell" */
            td.style.display = "table-cell";
        }
    })
}

/**This function is an outliar, it should actually be in item_Chosen, but because the 
 * eyebrows section and possibly extra stuff such as color as it's own distinct table, I can't
 * put it in the function beneath
 */
function eyebrows_Chosen(extra_clicked_html) {
    bibletar_eyebrows = extra_clicked_html;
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

/**Instead of individually placing it everytime, I can have it here, so I can change the cost
 * increment for an item anytime I want, the cost_of_item_html, represents the increment
 * cost for each new item
 */
var cost_of_item_html = 10;
function item_Purchased(item_bought_html) {
    i_have_enough_money = false;
    cost_of_item = 0;
    // item_clicked = (item_clicked_html + (acquired_stuff_closet[shop_section - 1].length - 3));
    
    // figure out cost of item
    /** num_item_down_list is always consecutive */
    var num_item_down_list = (item_bought_html + (acquired_stuff_closet[shop_section - 1].length - 3));
    /** Had to change up the protcols slightly, just to ensure that numbers for cost weren't completely 
     * consecutive but calculate the cost based off of the svg number for the image file, it looks
     * a bit messy but hey Glory be to God we finally did it.
     */
    cost_of_item = (cost_of_item_html * (not_acquired_stuff_shop[shop_section - 1][num_item_down_list - (acquired_stuff_closet[shop_section - 1].length + 1)]));

    /** cost_of_item_html is always 10 dollars, the real cost will be cost_of_item */
    if (my_cash >= cost_of_item) {
        i_have_enough_money = true;
    }
    
    if (i_have_enough_money == true) {
        // Figure out the item clicked, so I can draw it on the canvas
        item_clicked = (item_bought_html + (acquired_stuff_closet[shop_section - 1].length - 3));
        // Get the index_spliced
        index_spliced = (item_clicked - (acquired_stuff_closet[shop_section - 1].length));
        // Get the svg number of the image file that was spliced
        svg_of_index_spliced = not_acquired_stuff_shop[shop_section - 1][index_spliced - 1];
        // remove it from the shop because it has been bought
        not_acquired_stuff_shop[shop_section - 1].splice((index_spliced - 1), 1);
        // add it to my closet
        acquired_stuff_closet[shop_section - 1].push(svg_of_index_spliced);

        my_cash -= cost_of_item;
        save_Data_to_Local_or_Session_Storage();
    } else {
        alert("Sorry, this item costs: $" + cost_of_item + " and you don't have enough cash to purchase it!! Please try again later");
    }

    /* play cash kaching sound when user try to buy an item regardless of whether they have enough 
    money or not, pause the sound, reset current time to 0 so that people can spam the ringer, it's
    nice, fun, and pleasing to the ears, LOL, I like allowing kids to do weird stuff, it brings
    memories!! */
    sound_cash_kaching.pause();
    sound_cash_kaching.currentTime = 0;
    sound_cash_kaching.play();
    
    /**Because the item no longer exists in the shop, and now exists in the closet, I have
     * to get it to display the last item that was bought from your closet, the one you bought
     * and since it is always pushed to the end of the array, it will be at the end of the array
     */
    if (i_have_enough_money == true) {
        // item_clicked = acquired_stuff_closet[shop_section - 1][(acquired_stuff_closet[shop_section - 1].length)]
        item_clicked = (acquired_stuff_closet[shop_section - 1].length);
    
        /** Sets bibletar part to correct item_clicked so that it can be displayed properly on the canvas */
        if (shop_section == 1) {
            bibletar_background = item_clicked;
        }
        if (shop_section == 3) {
            bibletar_shirt = item_clicked;
        }
        if (shop_section == 4) {
            bibletar_glasses = item_clicked;
        }
        if (shop_section == 5) {
            bibletar_hats = item_clicked;
        }
    }

    /** Must update all image references, but not everything, just the specific section we are looking
     * at, that way instead of displaying shirts still it doesn't start displaying background
     * and make that switch when I didn't want it to switch or press on the switch
     * , or it will still show the same image in the same place
     * even after they are bought
    * updateAllImageReferences();
     */
    updateClosetSection(closet_section);
    updateShopSection(shop_section);

}

function item_Chosen(item_clicked_html) {
    i_have_enough_money = false;
    // delete_and_add_images_and_sometimes_cells();

    // First of all we need to check if the item is accessible, if it is accessible it will NOT say "NaN"
    const images_closet = document.querySelectorAll('#choose_bibletar_stuff img');
    const images_shop = document.querySelectorAll('#choose_shop_stuff img');
    var item_is_accessible = true;

    if (bibletar_maker_page == 2) {
        images_closet.forEach((img, index)=> {
            if (((index -1) + acquired_stuff_closet[closet_section - 1][1]) == item_clicked_html) {
                /**instead of just doing img.src I am doing img.src.split('/').pop() 
                 * .split splits all of the stuff into an array based of of what you are spliting it off
                 * in this case it is '/' the slash, then pop return the last element of an array, so I don't
                 * want the entire img.src link, I just want the last part after the slash which is NaN
                 */
                if (img.src.split('/').pop() == "NaN") {
                    item_is_accessible = false;
                }
            }
            if (acquired_stuff_closet[closet_section - 1][item_clicked_html] == 0) {
                    // if it equals 0 that means nothing is there so the item should not even be accessible
                    item_is_accessible = false;
                }
        });
    } else {
        if (bibletar_maker_page == 3) {
            // appranetly index for each starts at 1 unlike how arrays work where it starts at zero
            images_shop.forEach((img, index)=> {
                /** -3 because that's the length originally seen when jumping to shop section from closet
                 * section, because generally you get 3 basic free bibletar stuff, but then once you buy
                 * stuff you get more, so the difference will no longer remain 3, this should only be 
                 * happening in the shop and NOT in the closet
                 */
                if ((index + not_acquired_stuff_shop[shop_section - 1][1] -1) == (item_clicked_html + (acquired_stuff_closet[shop_section - 1].length - 3))) {
                    if (img.src.split('/').pop() == "NaN") {
                        item_is_accessible = false;
                    }
                }
                if (not_acquired_stuff_shop[shop_section - 1][(item_clicked_html + (acquired_stuff_closet[shop_section - 1].length - 3))] == 0) {
                    // if it equals 0 that means nothing is there so the item should not even be accessible
                    item_is_accessible = false;
                }
                // console.log("index: " + (index + not_acquired_stuff_shop[shop_section - 1][1] -1));
                // console.log("img.src is: " + img.src.split('/').pop());
                // console.log("item clicked html: " + (item_clicked_html + (acquired_stuff_closet[shop_section - 1].length - 3)));
                // if(index == (item_clicked_html + (acquired_stuff_closet[shop_section - 1].length - 3))) {
                //     console.log("true");
                // }
                // console.log("item is accessible: " + item_is_accessible);
                // console.log("");
            });
        }
    }

    if (item_is_accessible == true) {
        /** -3 because that's the length originally seen when jumping to shop section from closet
         * section, because generally you get 3 basic free bibletar stuff, but then once you buy
         * stuff you get more, so the difference will no longer remain 3, this should only be happening in the
         * shop and not in the closet
         */
        if (bibletar_maker_page == 3) {
            item_clicked = (item_clicked_html + (acquired_stuff_closet[shop_section - 1].length - 3));
        } else {
            if (bibletar_maker_page == 2) {
                item_clicked = item_clicked_html;
            }
        }
    
        if (bibletar_maker_page == 2) {
            if (closet_section == 1) {
                bibletar_background = item_clicked;
            }
            if (closet_section == 2) {
                bibletar_face = item_clicked;
            }
            if (closet_section == 3) {
                bibletar_shirt = item_clicked;
            }
            if (closet_section == 4) {
                bibletar_glasses = item_clicked;
            }
            if (closet_section == 5) {
                bibletar_hats = item_clicked;
            }
            if (closet_section == 6) {
                bibletar_eyes = item_clicked;
            }
            if (closet_section == 7) {
                bibletar_eyebrows = item_clicked;
            }
            if (closet_section == 8) {
                bibletar_nose = item_clicked;
            }
            if (closet_section == 9) {
                bibletar_mouth = item_clicked;
            }
            if (closet_section == 10) {
                bibletar_hair = item_clicked;
            }
        }
        /**I'm making my life easy and keeping the numbers the same relative to the top so I don't cause
         * problems down the line for "type_of_drawing" or anything else, and that way I don't have
         * to make more if statements
         */
        if (bibletar_maker_page == 3) {
            if (shop_section == 1) {
                bibletar_background = item_clicked;
            }
            if (shop_section == 3) {
                bibletar_shirt = item_clicked;
            }
            if (shop_section == 4) {
                bibletar_glasses = item_clicked;
            }
            if (shop_section == 5) {
                bibletar_hats = item_clicked;
            }
        }

    }

}

function match_drawings_to_correct_bibletar() {
    /**current_bibletar at a specific element in the array does not give you the correct svg
     * file number for the image, it is more of a placement number, that helps you detect which
     * image on the screen was clicked, works more of consecutively if you get what I mean, once
     * I combined the acquired stuff array of arrays and the not acuired stuff array of arrays
     * I can use combined_array_of_arrays and current_bibletar to detect the actual svg
     * file number
     */
    var combined_array_of_arrays = [];

    for (let i = 0; i < 10; i++) {
        combined_array_of_arrays.push(acquired_stuff_closet[i].concat(not_acquired_stuff_shop[i]));
        // console.log(acquired_stuff_closet[i].concat(not_acquired_stuff_shop[i]));
    }

    img_background.src = "./images/background" + combined_array_of_arrays[0][(current_bibletar[1] - 1)] + ".svg";
    img_eyes.src = "./images/eyes" + combined_array_of_arrays[5][(current_bibletar[6] - 1)] + ".svg";
    img_noses.src = "./images/noses" + combined_array_of_arrays[7][(current_bibletar[8] - 1)] + ".svg";
    if (i_am_a_boy == true ) {
        /**You might be wondering why include face as well, because women's necks are in
         * fact visibily thinner, and men's necks are in fact visibly thicker, also
         * women sometimes put on makeup, which means their mouths = lips will be
         * different colors, also there are also some other differences which i will leave
         * up to the professionals
         */
        img_face.src = "./images/face_men" + combined_array_of_arrays[1][(current_bibletar[2] - 1)] + ".svg";
        img_shirt.src = "./images/shirt_men" + combined_array_of_arrays[2][(current_bibletar[3] - 1)] + ".svg";
        img_glasses.src = "./images/glasses_men" + combined_array_of_arrays[3][(current_bibletar[4] - 1)] + ".svg";
        img_hats.src = "./images/hats_men" + combined_array_of_arrays[4][(current_bibletar[5] - 1)] + ".svg";
        img_eyebrows.src = "./images/eyebrows_men" + combined_array_of_arrays[6][(current_bibletar[7] - 1)] + ".svg";
        img_mouths.src = "./images/mouths_men" + combined_array_of_arrays[8][(current_bibletar[9] - 1)] + ".svg";
        img_hair.src = "./images/hair_men" + combined_array_of_arrays[9][(current_bibletar[10] - 1)] + ".svg";
    } else {
        if (i_am_a_girl == true) {
            img_face.src = "./images/face_women" + combined_array_of_arrays[1][(current_bibletar[2] - 1)] + ".svg";
            img_shirt.src = "./images/shirt_women" + combined_array_of_arrays[2][(current_bibletar[3] - 1)] + ".svg";
            img_glasses.src = "./images/glasses_women" + combined_array_of_arrays[3][(current_bibletar[4] - 1)] + ".svg";
            img_hats.src = "./images/hats_women" + combined_array_of_arrays[4][(current_bibletar[5] - 1)] + ".svg";
            img_eyebrows.src = "./images/eyebrows_women" + combined_array_of_arrays[6][(current_bibletar[7] - 1)] + ".svg";
            img_mouths.src = "./images/mouths_women" + combined_array_of_arrays[8][(current_bibletar[9] - 1)] + ".svg";
            img_hair.src = "./images/hair_women" + combined_array_of_arrays[9][(current_bibletar[10] - 1)] + ".svg";
        }
    }
}

function drawUsersBibletar() {
    // Draw Back Box Layer for User's Bibletar
    // ctx.fillStyle = 'rgb(1, 1, 1)';
    // ctx.fillRect(987, 97, 336, 306);
    // ctx.fillStyle = 'rgb(129, 116, 115)';
    // ctx.fillRect(990, 100, 330, 300);

    // WRITE PLAYER'S NAME
    ctx.font = "40px Arial";
    ctx.strokeStyle = 'rgb(10, 9, 9)';
    ctx.strokeText(my_name, 1010, 450);
    ctx.fillStyle = 'rgb(8, 8, 8)';
    ctx.fillText(my_name, 1010, 450);

     // Player's Cash
    ctx.font = "25px Arial";
    ctx.fillStyle = 'rgb(8, 8, 8)';
    ctx.fillText("CASH: $" + my_cash, 1100, 485);

    updateCurrentBibletarCodeNumber();
    match_drawings_to_correct_bibletar();

    function detect_specific_drawing (number_for_drawing, section_shop_or_closest) {
        var bibletar_type_dsd = [bibletar_background, bibletar_face, bibletar_shirt, bibletar_glasses, bibletar_hats, bibletar_eyes, bibletar_eyebrows, bibletar_nose, bibletar_mouth, bibletar_hair];


        if (bibletar_maker_page == 2) {
            // closet section
            number_for_drawing = acquired_stuff_closet[section_shop_or_closest - 1][(bibletar_type_dsd[section_shop_or_closest - 1] - 1)];
        } else {
            if (bibletar_maker_page == 3) {
                // shop section
                /** I'm doing minus three because generally speaking I give 3 basic clothes at the start,
                 * once we get to the shop section it's a difference of 3 generally speaking, assuming you don't
                 * have an account and you haven't bought anything from the shop (store), but we're countering
                 * that with length of the stuff you've acquired which at the start would be three but if you've
                 * bought stuff then it would be 4 - 3, or 5-3 dpending on how much stuff you've bought, this 
                 * counter is important to figure out what number between the type of drawing and ".svg" says,
                 * remember, we are accessing the numbers because they exist in the array of arrays for
                 * acquired_stuff_closet and not_acquired_stuff_shop
                 */
                if (i_have_enough_money == false) {
                    // from shop section
                    /* This was the old code I was using
                    number_for_drawing = not_acquired_stuff_shop[section_shop_or_closest - 1][(((bibletar_type_dsd[section_shop_or_closest - 1] -1) - 3) + acquired_stuff_closet[section_shop_or_closest - 1].length)]
                    and come to think of it I don't know why I was using that because it is blatantly wrong!! 
                    Thank you God for helping me fix this and find this mistake */
                    if (section_shop_or_closest == 1 || section_shop_or_closest == 3 || section_shop_or_closest == 4 || section_shop_or_closest == 5) {
                        /** We have to do this because, the references to acquired_stuff_closet, won't work properly 
                         * for backgrounds, glasses, shirts, and hats since some of the stuff exists in not_acquired_stuff_closet,
                         * it will no longer be accessible in the shop, well at least the data. I still be able to draw
                         * it on the screen, but the size widths and heights that go along with the data won't be correct, so
                         * I need to combine the arrays so that it returns that correct specific drawing but
                         *  in this function it is known as number_for_drawing, this way it doesn't return and undefined value.
                         */
                        var combine_the_array = []
                        combine_the_array.push(acquired_stuff_closet[section_shop_or_closest - 1].concat(not_acquired_stuff_shop[section_shop_or_closest - 1]));
                        /**For some reason when you push, it is still an array of arrays, so I have to access the right one at zero */
                        number_for_drawing = combine_the_array[0][bibletar_type_dsd[section_shop_or_closest - 1] - 1];
                    } else {
                        number_for_drawing = acquired_stuff_closet[section_shop_or_closest - 1][((bibletar_type_dsd[section_shop_or_closest - 1] -1))]
                    }
                } else {
                    /* from closet section, because item will no longer exist in the shop and it will be
                    in your closet */
                    number_for_drawing = acquired_stuff_closet[section_shop_or_closest - 1][(bibletar_type_dsd[section_shop_or_closest - 1] - 1)];
                }
            }
        }
        console.log();
        return number_for_drawing;
    }

    function printMeOutSvgFileNumber () {
        /** I use this file just to double check the the detect_specific_drawing function is actually
         * working, if it's not working then I can use this function to print out what it thinks the
         * svg number is, and I can double check my checking if the svg file number is the has the same
         * image as the image shown on the screen on my character
         */

        /* I also have to minus 1 once I am able to access the bibletar_type_dsd at whatever placement because 
        arrays always start from zero and not 1 */
        var bibletar_type_dsd = [bibletar_background, bibletar_face, bibletar_shirt, bibletar_glasses, bibletar_hats, bibletar_eyes, bibletar_eyebrows, bibletar_nose, bibletar_mouth, bibletar_hair];
        var pmesfnbt = ["background", "face", "shirt", "glasses", "hats", "eyes", "eyebrows", "noses", "mouths", "hair"];

        if (bibletar_maker_page == 2) {
            console.log("Bibletar Type: " + pmesfnbt[closet_section -1] + " Svg File Number: " + acquired_stuff_closet[closet_section - 1][(bibletar_type_dsd[closet_section - 1] -1)]);
        } else {
            if (bibletar_maker_page == 3) {
                console.log("Bibletar Type: " + pmesfnbt[shop_section -1] + "Svg File Number: " + not_acquired_stuff_shop[shop_section - 1][(((bibletar_type_dsd[shop_section -1] -1) - 3) + acquired_stuff_closet[shop_section - 1].length)]);
            }
        }

        /**How do we know that we can access a variable's number even if it is accessed from an array, we know it
         * works by testing it with this console.log like so below
        console.log("Bibletar_background variable: " + bibletar_type_dsd[0]);
        this means out function will work, well the bare minimums

         */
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
        var specific_drawing = 0;
        specific_drawing = detect_specific_drawing(specific_drawing, type_of_drawing);

        if (i_am_a_developer == true) {
            ctx.font = "30px Arial";
            ctx.fillStyle = "rgb(0,0,0)";
            if (type_of_drawing == closet_section) {
                ctx.fillText("Specific Drawing: " + specific_drawing, 1020, 618);
            }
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
            increase_width_by = 2.0;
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
                // default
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
    resizeImageByPixels_and_draw(img_background, 980, 100, 300, 1);
    resizeImageByPixels_and_draw(img_face, 1067.5, 145, 175, 2);
    resizeImageByPixels_and_draw(img_shirt, 1077, 300, 100, 3);
    resizeImageByPixels_and_draw(img_eyes, 1115, 200, 20, 6);
    resizeImageByPixels_and_draw(img_eyebrows, 1114, 187, 12, 7);
    resizeImageByPixels_and_draw(img_mouths, 1139, 260, 17, 9);
    resizeImageByPixels_and_draw(img_noses, 1153, 220, 30, 8);
    resizeImageByPixels_and_draw(img_glasses, 1150, 230, 50, 4);
    resizeImageByPixels_and_draw(img_hair, 1097, 135, 44, 10);
    resizeImageByPixels_and_draw(img_hats, 1150, 140, 50, 5);

    // ctx.drawImage(img_background, 980, 100, 360, 300);
    // ctx.drawImage(img_shirt, 980, 100, 360, 300);

    

}

function bibletarShopPage () {
     // bibletar maker gradient background
    var gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
    
    // 3. Add color stops
    // gradient.addColorStop(0, 'red');     // Start color (0%)
    // gradient.addColorStop(0.5, 'yellow'); // Middle color (50%)
    // gradient.addColorStop(1, 'blue');    // End color (100%)
    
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


    bibletarInnerMakerBorder();



    ctx.fillStyle = 'rgb(238, 255, 194)';
    ctx.fillRect(200, 50, 1150, 650);
    if (i_am_a_boy == true ) {
        ctx.fillStyle = 'rgb(78, 110, 174)';
    } else {
        if (i_am_a_girl == true) {
            ctx.fillStyle = 'rgb(174, 78, 158)';
        }
    }
    ctx.fillRect(200, 50, 1150, 40);


    
    // black shadow add
    ctx.shadowColor = 'rgb(8, 8, 8)';
    ctx.shadowBlur = 3;
    ctx.shadowOffsetX = 1;
    ctx.shadowOffsetY = 1;


    ctx.font = "25px Arial";
    ctx.strokeStyle = 'rgb(255, 255, 255)';
    if (i_am_a_boy == true) {
        ctx.strokeText("Boys' Bibletar SHOP", 210, 77);
    } else {
        if (i_am_a_girl == true) {
            ctx.strokeText("Girls' Bibletar SHOP", 210, 77);
        }
    }
    ctx.fillStyle = 'rgb(252, 250, 250)';
    if (i_am_a_boy == true) {
        ctx.fillText("Boys' Bibletar SHOP", 210, 77);
    } else {
        if (i_am_a_girl == true) {
            ctx.fillText("Girls' Bibletar SHOP", 210, 77);
        }
    }


    // black shadow remove
    ctx.shadowColor = "white";
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;

    if(i_am_a_boy == true) {
        shop_page_background_mens_or_womens.src = "./images/shop_page_background_mens.svg"
    } else {
        if (i_am_a_girl == true) {
            shop_page_background_mens_or_womens.src = "./images/shop_page_background_womens.svg"
        }
    }

    /**I hade to change the leave shop position because apparently the mouse event listener
     * permits double clicks, even though I don't want that, which makes it go all the way to the first
     * page :(
     */
    // Leave Shop 
    ctx.fillStyle = 'rgb(12, 12, 12)';
    ctx.fillRect(1130 -353, 52, 176, 36);
    if (mouseX > 774 && mouseX < 948 && mouseY > 50 && mouseY < 83) {
        ctx.fillStyle = 'rgb(236, 16, 247)';
    } else {
        ctx.fillStyle = 'rgb(147, 6, 154)';
    }
    ctx.fillRect(1130 -350, 55, 170, 30);

    // black shadow add
    ctx.shadowColor = "black";
    ctx.shadowBlur = 1;
    ctx.shadowOffsetX = -1;
    ctx.shadowOffsetY = 1;
    
    ctx.font = "25px Arial";
    ctx.fillStyle = 'rgb(252, 250, 250)';
    ctx.fillText("Leave Shop", 1150 -350, 77);
    
    
    // black shadow remove
    ctx.shadowColor = "white";
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;



    drawUsersBibletar();
}

function bibletarInnerMakerBorder () {
    // back layer background for engine chooser
    
    // black shadow add
    ctx.shadowColor = 'rgba(0, 0, 0, 0.4)';
    ctx.shadowBlur = 15;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;

    var gradient2 = ctx.createLinearGradient(0, 45, 0, 45 + 660);
    gradient2.addColorStop(0, 'rgb(118, 118, 118)');     // Start color (0%)
    gradient2.addColorStop(1, 'rgb(222, 222, 222)');    // End color (100%)
    // ctx.fillStyle = 'rgb(1, 1, 1)';
    ctx.fillStyle = gradient2;
    var bolden_text = 6;
    for (let i = 0; i < bolden_text; i++) {
        ctx.fillRect(195, 45, 1160, 660);
    }

    // black shadow remove
    ctx.shadowColor = "white";
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;
}

function bibletarMakerHome() {

    // bibletar maker gradient background
    var gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
    
    // 3. Add color stops
    // gradient.addColorStop(0, 'red');     // Start color (0%)
    // gradient.addColorStop(0.5, 'yellow'); // Middle color (50%)
    // gradient.addColorStop(1, 'blue');    // End color (100%)
    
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
    

    // other closet color chaanges
    var color_to_use;
    if (i_am_a_boy == true) {
        color_to_use = 'rgb(7, 97, 153)';
    } else {
        if (i_am_a_girl  == true) {
            color_to_use = 'rgb(168, 3, 174)';
        }
    }
    document.getElementById('bibletar_designs').querySelector('caption').style.backgroundColor = color_to_use;
    document.getElementById('choose_bibletar_stuff').querySelector('caption').style.backgroundColor = color_to_use;
    document.getElementById('title-extra').style.backgroundColor = color_to_use;
    // document.getElementById('choose_bibletar_extra').querySelector('caption').style.backgroundColor = color_to_use;
    
    bibletarInnerMakerBorder();

    ctx.fillStyle = 'rgb(238, 255, 194)';
    ctx.fillRect(200, 50, 1150, 650);
    if (i_am_a_boy == true ) {
        ctx.fillStyle = 'rgb(78, 110, 174)';
    } else {
        if (i_am_a_girl == true) {
            ctx.fillStyle = 'rgb(174, 78, 158)';
        }
    }
    ctx.fillRect(200, 50, 1150, 40);

    // Leave / Cancel
    if (mouseX > 980 && mouseX < 1106 && mouseY > 662 && mouseY < 691) {
        ctx.fillStyle = 'rgb(246, 23, 11)';
    } else {
        ctx.fillStyle = 'rgb(154, 14, 6)';
    }
    ctx.fillRect(980, 55 + 610, 130, 30);
    ctx.font = "25px Arial";
    ctx.fillStyle = 'rgb(252, 250, 250)';
    
    // black shadow add
    ctx.shadowColor = "black";
    ctx.shadowBlur = 1;
    ctx.shadowOffsetX = -1;
    ctx.shadowOffsetY = 1;
    
    /**I had to move leave and save and exit down because once you get a really big hat, it is going to cover
     * these button, meaning the user will not be able to leave or save their bibletar
     */
    ctx.fillText("Cancel", 1005, 687);

    // black shadow remove
    ctx.shadowColor = "white";
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;

    // Save and Exit
    if (mouseX > 1127 && mouseX < 1326 && mouseY > 663 && mouseY < 691) {
        ctx.fillStyle = 'rgb(13, 250, 17)';
    } else {
        ctx.fillStyle = 'rgb(6, 154, 8)';
    }
    ctx.fillRect(1130, 55 + 610, 200, 30);

    // black shadow add
    ctx.shadowColor = "black";
    ctx.shadowBlur = 1;
    ctx.shadowOffsetX = -1;
    ctx.shadowOffsetY = 1;

    ctx.font = "25px Arial";
    ctx.fillStyle = 'rgb(252, 250, 250)';
    ctx.fillText("Save and Exit", 1150, 687);

     // black shadow remove
    ctx.shadowColor = "white";
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;




    // black shadow add
    ctx.shadowColor = 'rgb(8, 8, 8)';
    ctx.shadowBlur = 3;
    ctx.shadowOffsetX = 1;
    ctx.shadowOffsetY = 1;

    ctx.font = "25px Arial";
    ctx.strokeStyle = 'rgb(255, 255, 255)';
    if (i_am_a_boy == true) {
        ctx.strokeText("Boys' Bibletar Maker - My Closet", 210, 77);
    } else {
        if (i_am_a_girl == true) {
            ctx.strokeText("Girls' Bibletar Maker - My Closet", 210, 77);
        }
    }
    ctx.fillStyle = 'rgb(252, 250, 250)';
    if (i_am_a_boy == true) {
        ctx.fillText("Boys' Bibletar Maker - My Closet", 210, 77);
    } else {
        if (i_am_a_girl == true) {
            ctx.fillText("Girls' Bibletar Maker - My Closet", 210, 77);
        }
    }

    // black shadow remove
    ctx.shadowColor = "white";
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;


    // Choose whether to display boys' hair logo or girls' hair logo
    if (i_am_a_boy == true) {
        document.getElementById('boy_hair').style.visibility = "visible";
        document.getElementById('girl_hair').style.visibility = "hidden";
        
    } else {
        if (i_am_a_girl == true) {
            document.getElementById('girl_hair').style.visibility = "visible";
            document.getElementById('boy_hair').style.visibility = "hidden";
        } else {
        }
    }

    drawUsersBibletar();

    const shop_button_round_edges = 20;
    const shop_button_x_pos = 1084;
    const shop_button_y_pos = 500;
    const shop_button_width = 150;
    const shop_button_height = 65;


    // SHOP
    // ctx.fillStyle = 'rgb(51, 5, 3)';
    ctx.fillStyle = 'rgb(3, 40, 51)';
    ctx.beginPath();
    ctx.roundRect(shop_button_x_pos - 3, shop_button_y_pos - 3, shop_button_width + 6, shop_button_height + 6, shop_button_round_edges);
    ctx.fill();

    var gradient2 = ctx.createLinearGradient(0, shop_button_y_pos, 0, shop_button_y_pos + shop_button_height);
    
    if (mouseX < 1236 && mouseX > 1080 && mouseY < 565 && mouseY > 495) {
        // mouse HOVER
        // ctx.fillStyle = 'rgb(254, 29, 17)';
        gradient2.addColorStop(0, 'rgb(164, 220, 255)');
        gradient2.addColorStop(1, 'rgb(39, 176, 255)');
        ctx.fillStyle = gradient2;
    } else {
        // mouse OFF
        // ctx.fillStyle = 'rgb(157, 16, 8)';
        gradient2.addColorStop(0, 'rgb(0, 157, 255)');
        gradient2.addColorStop(1, 'rgb(0, 81, 128)');
        ctx.fillStyle = gradient2;
    }

    // black shadow add
    ctx.shadowColor = "black";
    ctx.shadowBlur = 1;
    ctx.shadowOffsetX = -1;
    ctx.shadowOffsetY = 1;
    
    ctx.beginPath();
    ctx.roundRect(shop_button_x_pos, shop_button_y_pos, shop_button_width, shop_button_height, shop_button_round_edges);
    ctx.fill();

    ctx.font = "40px Arial";
    ctx.strokeStyle = 'rgb(250, 249, 249)';
    ctx.strokeText("SHOP", 1100, 545);
    ctx.fillStyle = 'rgb(247, 243, 243)';
    ctx.fillText("SHOP", 1100, 545);
    
    // black shadow remove
    ctx.shadowColor = "white";
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;
    

}

function boy_bibletar() {
    bibletar_maker_page = 2;
    i_am_a_boy = true;
     updateAllImageReferences();
}

function girl_bibletar() {    
    bibletar_maker_page = 2;
    i_am_a_girl = true;
     updateAllImageReferences();
}

function bibleMaker_background () {

    // blue background
    var gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
    
    // 3. Add color stops
    // gradient.addColorStop(0, 'red');     // Start color (0%)
    // gradient.addColorStop(0.5, 'yellow'); // Middle color (50%)
    // gradient.addColorStop(1, 'blue');    // End color (100%)
    
    gradient.addColorStop(0, 'rgb(0, 48, 138)');     // Start color (0%)
    // gradient.addColorStop(0.5, 'yellow'); // Middle color (50%)
    gradient.addColorStop(1, 'rgb(1, 152, 34)');    // End color (100%)
    
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    /**Goes to right place, regardless of web browser used, or how small or big the user's
     * laptop, or PC is
     */
    var x_shift_big_box = 333;
    // black stroke
    ctx.fillStyle = 'rgb(3, 3, 3)';
    // ctx.fillRect(320, 20, 870, 170);
    ctx.fillRect(x_shift_big_box, 20, 870, 170);
    ctx.fillStyle = 'rgb(3, 3, 3)';
    // ctx.fillRect(327, 7, 876, 176);
    ctx.fillRect(x_shift_big_box + 7, 7, 876, 176);
    ctx.fillStyle = 'rgb(49, 77, 125)';
    // ctx.fillRect(330, 10, 870, 170);
    ctx.fillRect(x_shift_big_box + 10, 10, 870, 170);

    // other little dark blue rectangle
    var x_shift_small_box = 440;
    ctx.fillStyle = 'rgb(3, 3, 3)';
    ctx.fillRect((x_shift_small_box - 2), 117, 624, 64);
    ctx.fillStyle = 'rgb(27, 44, 75)';
    ctx.fillRect((x_shift_small_box), 119, 620, 60);


    var x_shift_text = 463;
    var x_backdrop_increment = -3;
    var y_baseline = 167;
    //background dark shadow
    ctx.font = "50px Arial";
    ctx.strokeStyle = 'rgb(2, 2, 2)';
    // ctx.strokeText("Click to go to your section", 457, 163);
    ctx.strokeText("Click to go to your section",  (x_shift_text - x_backdrop_increment), y_baseline);
    ctx.fillStyle = 'rgb(0, 0, 0)';
    // ctx.fillText("Click to go to your section", 457, 163);
    ctx.fillText("Click to go to your section", (x_shift_text - x_backdrop_increment), y_baseline);

    const click_go_section_color = 'rgb(255, 238, 0)';
    ctx.font = "50px Arial";
    ctx.strokeStyle = click_go_section_color;
    // ctx.strokeText("Click to go to your section", 460, 160);
    ctx.strokeText("Click to go to your section",  x_shift_text, (y_baseline - 3));
    ctx.fillStyle = click_go_section_color;
    // ctx.fillText("Click to go to your section", 460, 160);
    ctx.fillText("Click to go to your section",   x_shift_text, (y_baseline - 3));


    // black shadow add
    ctx.shadowColor = "black";
    ctx.shadowBlur = 2;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;
    
    var x_shift_glory_to_God_text = 175;
    ctx.font = "25px Arial";
    ctx.strokeStyle = 'rgba(250, 250, 249, 0.4)';
    ctx.strokeText("Creator | Divine | Awesome | Loving | Supreme | Jesus | Good Father | Prince of Peace | Mighty God | Holy", x_shift_glory_to_God_text, 220);
    ctx.fillStyle = 'rgb(252, 252, 251)';
    ctx.fillText("Creator | Divine | Awesome | Loving | Supreme | Jesus | Good Father | Prince of Peace | Mighty God | Holy",  x_shift_glory_to_God_text, 220);


    var x_shift_john_3_16_verse = 290;
    ctx.font = "15px Arial";
    // ctx.strokeStyle = 'rgb(250, 250, 249)';
    // ctx.strokeText("John 3:16 “For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life.”", x_shift_john_3_16_verse, canvas.height - 30);
    ctx.fillStyle = 'rgb(252, 252, 251)';
    ctx.fillText("John 3:16 “For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life.”",  x_shift_john_3_16_verse, canvas.height - 30);


    // black shadow remove
    ctx.shadowColor = "white";
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;

    // white shadow add
    ctx.shadowColor = "white";
    ctx.shadowBlur = 10;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;


    var center_gender_section_text_x = 540;

    
    ctx.font = "35px Arial";
    ctx.fillStyle = 'rgb(0, 0, 0)';
    ctx.fillText("Boy", (center_gender_section_text_x) + 0 +10, 582);
    ctx.strokeStyle = 'rgb(5, 5, 5)';
    ctx.strokeText("Boy", (center_gender_section_text_x) + 1 +10, 581);
    ctx.strokeStyle = 'rgb(33, 0, 153)';
    ctx.strokeText("Boy", (center_gender_section_text_x) + 2 +10, 580);
    ctx.fillStyle = 'rgb(33, 0, 153)';
    ctx.fillText("Boy", (center_gender_section_text_x) + 2 +10, 580);

    ctx.font = "35px Arial";
    ctx.fillStyle = 'rgb(0, 0, 0)';
    ctx.fillText("Girl",  (center_gender_section_text_x) + 417 +35, 582);
    ctx.strokeStyle = 'rgb(13, 13, 13)';
    ctx.strokeText("Girl", (center_gender_section_text_x) + 418 +35, 581);
    ctx.strokeStyle = 'rgb(244, 15, 190)';
    ctx.strokeText("Girl", (center_gender_section_text_x) + 419 +35, 580);
    ctx.fillStyle = 'rgb(244, 15, 190)';
    ctx.fillText("Girl",  (center_gender_section_text_x) + 419 +35, 580);

    // white shadow remove
    ctx.shadowColor = "white";
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;

}

function loadingBox () {
    // looading box
    ctx.fillStyle = 'rgba(255, 26, 104, 1)';
    ctx.fillRect(50 + box_x_pos, canvas.height - 100, 50, 50);
    box_x_pos += 3;
    if (box_x_pos > canvas.width - 200) {
        box_x_pos = 0;
    }

}


function displayMouseX_and_MouseY () {
    if (i_am_a_developer == true) {
        ctx.font = "30px Arial";
        ctx.strokeStyle = 'rgb(190, 36, 36)';
        ctx.strokeText("MouseX: " + mouseX + " MouseY: " + mouseY, 10, 30);
        ctx.fillStyle = 'rgb(190, 36, 36)';
        ctx.fillText("MouseX: " + mouseX + " MouseY: " + mouseY, 10, 30);
    }

}

function drawSomething() {
    /**HIDE OR SHOW HTML ELEMENTS
     * Makes the text appear and disappear once the user clicks to go their section
     */ 
    if (bibletar_maker_page == 1) {
        bibleMaker_background();
        document.getElementById('bibletar_girl_or_boy').style.visibility = "visible";
        document.getElementById('bibletar_page_1_text').style.visibility = "visible";
        // none for display means hidden or invisible
        document.getElementById('bibletar_designs').style.display = "none";
        document.getElementById('choose_bibletar_stuff').style.display = "none";
        document.getElementById('title-extra').style.display = "none";
        document.getElementById('choose_bibletar_extra').style.display = "none";
        document.getElementById('shop_page_background').style.display = "none";
        document.getElementById('choose_shop_stuff').style.display = "none";
    } else if (bibletar_maker_page == 2) {
        document.getElementById('bibletar_girl_or_boy').style.visibility = "hidden";
        document.getElementById('bibletar_page_1_text').style.visibility = "hidden";
        // block in display means visible, in simple words, YOU CAN SEE IT!!!
        document.getElementById('bibletar_designs').style.display = "block";
        document.getElementById('choose_bibletar_stuff').style.display = "block";
        document.getElementById('title-extra').style.display = "block";
        document.getElementById('choose_bibletar_extra').style.display = "block";
        document.getElementById('shop_page_background').style.display = "none";
        document.getElementById('choose_shop_stuff').style.display = "none";
    } else if (bibletar_maker_page == 3 ){
        // none for display means hidden or invisible
        document.getElementById('bibletar_designs').style.display = "none";
        document.getElementById('choose_bibletar_stuff').style.display = "none";
        document.getElementById('title-extra').style.display = "none";
        document.getElementById('choose_bibletar_extra').style.display = "none";
        document.getElementById('shop_page_background').style.display = "block";
        document.getElementById('choose_shop_stuff').style.display = "block";
    } else {

    }


    // Mouse Detections
    mouseDetections();

    if (bibletar_maker_page == 1) {
        update_bibletar_svg_numbers();
    }

    /**HIDE OR SHOW JAVASCRIPT ELEMENTS */
    if (bibletar_maker_page ==2) {
        bibletarMakerHome();
    }
    if (bibletar_maker_page == 3) {
        bibletarShopPage();
    }

    // loadingBox();
    displayMouseX_and_MouseY();
    // console.log(boy_or_girl.innerText);


    if(front_page_text.length < 20) {
        front_page_text.push(0);
    }

    // Bible.io Live Text
    // if (front_page_text[0] == 0) {
    //     // When I keep erasing and rewriting it, I can't copy and paste the text, that's why I'm doing this
    //     bibletar_title.innerText = 'Bibletar Maker';
    //     boy_or_girl.innerText = 'Boy  Girl';
    //     // bibletar_sub_section.innerText = 'click to go to your section';
    //     front_page_text[0] +=1;
    // } else {
    //     // do nothing
    // }
    // console.log(big_text.innerText);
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
    drawSomething();
    /** All that requestAnimationFrame does it create a forever loop that can help me make
     * games or animations also, you can't control the fps it specifically hooked to match your
     * monitor's physical refresh rate
     */
    requestAnimationFrame(gameLoop);
    // console.log("Bibletar background: " + bibletar_background);
    // console.log("Item Clicked: " + item_clicked);
    // console.log("Current Bibletar: " + current_bibletar);
    // console.log("Old Bibletar: " + old_bibletar);
}

/** Inititalize Dimensions on load */
gameLoop();