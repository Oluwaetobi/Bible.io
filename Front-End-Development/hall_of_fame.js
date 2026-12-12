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

var hall_of_fame_clicked_is_a_boy = true;
var hall_of_fame_clicked_is_a_girl = false;

const canvas = document.getElementById('myCanvas');
const ctx = canvas.getContext('2d');


var i_am_a_developer = false;
const developer_tools = JSON.parse(localStorage.getItem('i_am_a_developer'));
if (developer_tools) {
    i_am_a_developer = developer_tools;
}


const top_border = 90;
const side_border = 2;
var player_Clicked_Name = "Unknown Player"

var hall_of_fame_bibletar_svg = [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1];
const hall_of_fame = {
    /** It might not look like it but all the data that is display on the country
     * hall of fame is controlled by here, I push in default values from a loop in 
     * the update_hall_of_fame function until we have 100 tables of data to track
     * players which I should be able to edit accordingly by fetching or receiving
     *  the data from a server whether through backend or front-end
     */
    everyones_points: [0, 0, 0, 0],
    countries: ["America", "America", "America", "America"],
    everyones_names: [" "],
    bibletar: [
        [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    ],
    // server_source: 'https://bible-io-backend-server.onrender.com',
}
var server_source = 'https://bible-io-backend-server.onrender.com';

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

var img_country = new Image();
img_country.src = "./images/country_America.svg"; // Sets default source url
img_country.alt = "country";

let mouseX = 0;
let mouseY = 0;

var box_x_pos = 1;
var gameOn = false;
var online = 0;
var members = 1000;
/* Being able to copy and paste text by using HTML is super important, especially when the text is super long,
that's one thing I like about HTML. As well as it's the core foundation to building websites. */
var play_front_page_text = [];


var img_background = new Image();
img_background.src = "./images/background1.svg"; // Set source URL
img_background.alt = "background image";

var img_my_country = new Image();
img_my_country.src = "./images/country_america.svg"; // Set source URL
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


async function captureAndSaveScreen() {
  try {
    // Prompt the user to select the screen to capture
    const stream = await navigator.mediaDevices.getDisplayMedia({
      video: { displaySurface: "monitor" }, // Hints the browser to prefer full screen
      audio: false
    });

    // Load the video stream into a hidden video element
    const video = document.createElement("video");
    video.srcObject = stream;
    await video.play();

    // Draw the current video frame onto an HTML5 canvas
    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext("2d");
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    // Stop screen-sharing stream immediately
    stream.getTracks().forEach(track => track.stop());

    // Convert the canvas into an image and trigger a download
    const link = document.createElement("a");
    link.download = "the_bible.io_hall_of_fame.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
    console.log("Photo of the Bible.io Hall of Fame was saved successfully")

    show_printing_message = true;

  } catch (err) {
    console.error("Screen capture failed or was canceled:", err);
  }
}

var timer = 0;
var different_second = 0;
var show_printing_message = false;
const hide_printing_message_after_this_amount_of_seconds = 20;
function how_to_print_saved_photo_of_the_bibleio_hall_of_fame () {
    if (show_printing_message == false)  {
        return;
    }
    /* the user has successfully saved a photo of the Bible.io Hall of Fame, now I am going to tell
     them how to print it out */
     document.getElementById('how-to-print').style.display = "block";

    const date = new Date();
    const hours = date.getHours();
    const minutes = date.getMinutes();
    const seconds = date.getSeconds();

    if (seconds != different_second) {
        //  all this stuff is called every 1 second
        different_second = seconds;
        timer += 1;
    }

    if (timer >= hide_printing_message_after_this_amount_of_seconds) {
        document.getElementById('how-to-print').style.display = "none";
        show_printing_message = false;
        // reset timer
        timer = 0;
    }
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


figure_out_whether_hall_of_fame_click_is_a_boy_or_a_girl();
function figure_out_whether_hall_of_fame_click_is_a_boy_or_a_girl () {
    if (hall_of_fame_bibletar_svg[0]  == 1) {
        hall_of_fame_clicked_is_a_boy = true;
        hall_of_fame_clicked_is_a_girl = false;
    } else {
        hall_of_fame_clicked_is_a_girl = true;
        hall_of_fame_clicked_is_a_boy = false;
    }
}


function wipeOutEntireScreen() {
    ctx.clearRect(0,0, canvas.width, canvas.height);
    if (gameOn != false) {
        // When I keep erasing and rewriting it, I can't copy and paste the text
        big_text.innerText = '';
    }
}

function backgroundColorScreen () {
    var gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
    gradient.addColorStop(0, 'rgb(88, 119, 139)');     // Start color (0%)
    gradient.addColorStop(0.5, 'rgb(107, 140, 140)');
    gradient.addColorStop(1, 'rgb(90, 102, 118)');    // End color (100%)
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
}

function update_HTML_Text_And_Data_Information () {
    const members_display = document.getElementById('members-display');
    const online_display = document.getElementById('online-display');
    const iframe = document.querySelector('iframe');
    members_display.innerText = "Members: " + members + "+";
    online_display.innerText = "Online: " + online;

    /**changing youtube video width and height here to correct aspect ratio and to the desired width and height */
    iframe.width = "340";
    iframe.height = "191";
}

var liveDisplayText = [];
var liveDisplayPositions = [];
liveDisplayText.push("At Bible.io, we make the Bible fun. We don't just provide christian and biblical learning material, we give you a chance to connect and compete with friends in a biblical format and layout. It's not just a chance to show case your biblical knowledge but learn more about God and learn teachings and skills that will help you for life. Such as loving thy neighbor, treating others the way you would like to be treated. And much more, some of the things we teach go very much into depth and detail. We also have a vast library where you can learn all things biblical. Bible.io is a fun and awesome place for people of all ages to learn. It's online, it's massive, it's global, it's fun, it's Bible.io! And best of all, it's completely FREE and Educational!!! LIVE  LIVE  LIVE  LIVE  LIVE  LIVE  LIVE  LIVE  LIVE  LIVE  LIVE  LIVE  LIVE  LIVE  LIVE  LIVE  LIVE  LIVE  LIVE  LIVE  LIVE  LIVE  LIVE  LIVE  LIVE  LIVE  LIVE  LIVE  LIVE  LIVE  LIVE  LIVE  LIVE  LIVE  LIVE  LIVE  LIVE  LIVE  LIVE  LIVE  LIVE  LIVE  LIVE  LIVE  LIVE  LIVE  LIVE");
var liveDisplay_Text_Spacing = 9700;

/**The loop should be as many times as needed */
for (let i = 0; i < 5; i++) {
    liveDisplayPositions.push((i * liveDisplay_Text_Spacing) + 500);
}
var end_of_screen_benchmark  = (liveDisplay_Text_Spacing * -1);

// update_hall_fame and push in all default values before retrieving data from server
update_hall_of_fame();
makeA_Patch_Request();
function update_hall_of_fame () {

    /** Able to keep trach of the top 100 players in the entire world, now I need to also fetch it from
     * a server, now I need to work on backend and start actually putting the write data in the
     * hall_of_fame object
     */
    var amount_of_players_tracked = 100;
    if (hall_of_fame.bibletar.length <= amount_of_players_tracked) {
        for (let i = 0; i < amount_of_players_tracked; i++) {
            hall_of_fame.bibletar.push([1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]);
        }
    }
    if (hall_of_fame.countries.length <= amount_of_players_tracked) {
        for (let i = 0; i < amount_of_players_tracked; i++) {
            hall_of_fame.countries.push("America");
        }
    }
    if (hall_of_fame.everyones_points.length <= amount_of_players_tracked) {
        for (let i = 0; i < amount_of_players_tracked; i++) {
            hall_of_fame.everyones_points.push(0);
        }
    }
    if (hall_of_fame.everyones_names.length <= amount_of_players_tracked) {
        for (let i = 0; i < amount_of_players_tracked; i++) {
            hall_of_fame.everyones_names.push(" ");
        }
    }

    const images = document.querySelectorAll('#hall-of-fame-design img');
    const hof_text_display = document.querySelectorAll('#hall-of-fame-design td');
    const hof_header_display = document.querySelectorAll('#hall-of-fame-design th');

    /** Able to replace all image countries data in the hall of fame with the data in
     * the hall of fame object in the top of my program/file
     */
    images.forEach((img, index)=> {
        if(hall_of_fame.countries[index] != null) {
            img.src = ("./images/country_" + hall_of_fame.countries[index] + ".svg");
            img.alt = "Unknown country";
            img.width = 45;
            img.style.verticalAlign = "middle";
            // console.log("newSources[index]: " +  newSources[index]);
        }
    });

    /** Able to replace all data in the hall of fame with data in the hall of fame object
     * new the top of my program/file
     */
    hof_text_display.forEach((td, index)=> {
        var consecutive_numbers = Math.ceil(index/4);
        if(index % 4 == 0) {
            // country
            td.width = 40;
        }
        if(index % 4 == 1) {
            // rank
            td.textContent = consecutive_numbers;
            td.width = 20;
            td.style.color = 'rgb(255, 0, 0)';
            // semi bold
            td.style.fontWeight = "500";
            td.style.textShadow = "-0.5px 0.5px 1px rgba(0, 0, 0, 0.5)"
            td.style.borderRadius = "30px";
        }
        if(index % 4 == 2) {
            // name
            td.textContent = hall_of_fame.everyones_names[consecutive_numbers - 1];
            td.style.textAlign = "left";
            td.style.paddingLeft = "20px";
        }
        if(index % 4 == 3) {
            // points
            td.textContent = hall_of_fame.everyones_points[consecutive_numbers - 1];
            td.style.textAlign = "left";
            td.style.paddingLeft = "20px";
            td.style.color = 'rgb(0, 145, 24)';
            // semi bold
            td.style.fontWeight = "500";
            td.style.textShadow = "-0.5px 0.5px 1px rgba(0, 0, 0, 0.5)";
        }
        
    })

    hof_header_display.forEach((th, index)=> {
        if(index % 4 == 0) {
            // country
        }
        if(index % 4 == 1) {
            // rank
        }
        if(index % 4 == 2) {
            // name
            th.style.paddingLeft = "20px";
        }
        if(index % 4 == 3) {
            // points
            th.style.paddingLeft = "10px";
        }
        
    })


}


async function makeA_Patch_Request() {
  /** This function is used to the data on the Bible.io Hall of Fame, it was ORIGINALLY A GET REQUEST
   * but since that is consuming too much overhead and bandwidth and since I'm barely even using the
   * data I'm changing it to a PATCH request
   */
  const url = server_source;

  var req_data = ["get_hall_of_fame"];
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
    // console.log("Date Received: " , data.online);
    
    const default_bibletar_length = hall_of_fame.bibletar[0].length;
    
    online = data.online;
    // input at all data into the hall of fame object from server
    
    /** Remember it's important to do hall_of_fame.length and NOT data.hall_of_fame.length because
     * data.hall_of_fame.length has one extra pivot point make 101
     */
    for (let i = 0; i < hall_of_fame.everyones_points.length; i++) {
        // country
        hall_of_fame.countries[i] = data.hall_of_fame[i][0];
        // name
        if (data.hall_of_fame[i][1] == "Unknown Player") {
            hall_of_fame.everyones_names[i] = " ";
        } else {
            hall_of_fame.everyones_names[i] = data.hall_of_fame[i][1];
        }
        // points
        hall_of_fame.everyones_points[i] = data.hall_of_fame[i][2];
        // bibletars
        for (let j = 0; j < default_bibletar_length; j++) {
            hall_of_fame.bibletar[i][j] = data.hall_of_fame[i][3][j];
        }
    }

    
  } catch (error) {
    console.error('Error making GET request:', error);
  }


}


function live_Display_Slider () {
    ctx.fillStyle = 'rgb(214, 6, 6)';
    ctx.fillRect(0, 0, canvas.width, 30);
    var speed_drift = 1;

    for (let i = 0; i < liveDisplayPositions.length; i++) {
        // black shadow add
        ctx.shadowColor = "black";
        ctx.shadowBlur = 1.7;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;

        ctx.font = "20px Arial";
        var bolden_text = 3;
        for (let i = 0; i < bolden_text; i++) {
            ctx.fillStyle = 'rgb(252, 250, 250)';
            ctx.fillText(liveDisplayText[0], liveDisplayPositions[i], 20);
        }
        liveDisplayPositions[i] -= speed_drift;

        // black shadow remove
        ctx.shadowColor = "white";
        ctx.shadowBlur = 0;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;

        if (liveDisplayPositions[i] < end_of_screen_benchmark) {
            /* if the text has slidden of the screen place it about 20 pixels behind the last text in our array */
            var highest_x = 0;
            for (let j = 0; j < liveDisplayPositions.length; j++) {
                // looking for the element that is furthest right
                if (liveDisplayPositions[j] > highest_x) {
                    highest_x = liveDisplayPositions[j];
                }
            }
            liveDisplayPositions[i] = (highest_x + liveDisplay_Text_Spacing);
        }

    }

}

function loadingBox() {
    // looading box
    ctx.fillStyle = 'rgba(255, 26, 104, 1)';
    ctx.fillRect(50 + box_x_pos, canvas.height -50, 50, 50);
    
    box_x_pos += 3;
    if (box_x_pos > canvas.width + 100) {
        box_x_pos = -100;
    }

}

var player_clicked = 1;

// needs to be called at least once at the start as well as to also set all the even and odd colors
change_top_player_display(1);
function change_top_player_display(player_click_html) {
    player_clicked = player_click_html;
    /** Changes the display of the Top Player display to the correct one */
    for (let i = 0; i < hall_of_fame_bibletar_svg.length; i++) {
        hall_of_fame_bibletar_svg[i] = hall_of_fame.bibletar[player_click_html - 1][i];
    }
    
    player_Clicked_Name = hall_of_fame.everyones_names[player_click_html - 1];
    players_points = hall_of_fame.everyones_points[player_click_html - 1];
    img_country.src = ("./images/country_" + hall_of_fame.countries[player_click_html - 1] + ".svg");

    const hof_td_background = document.querySelectorAll('#hall-of-fame-design tr');

    hof_td_background.forEach((tr, index)=> {
        const pressed_color = 'rgb(99, 198, 255)';
        
        if (index % 2 == 0) {
            // even colors
            tr.style.backgroundColor = 'rgb(255, 255, 255)';
        }
        if (index % 2 == 1) {
            // odd colors
            tr.style.backgroundColor = 'rgb(198, 198, 198)';
        }
        if (index == player_click_html) {
            tr.style.backgroundColor = pressed_color;
        }
    })
}

var players_points = hall_of_fame.everyones_points[0];

function playerClickedBibletar () {

    // translucent rectangle right side of hall of fame
    var translucent_x_pos = 1080;
    var translucent_rec_y_size = 740;
    var translucent_rec_x_size = 430;

    var gradient = ctx.createLinearGradient(translucent_x_pos, 0, (translucent_x_pos + translucent_rec_x_size), 0);
    gradient.addColorStop(0, 'rgba(255, 255, 255, 0.1)');     // Start color (0%)
    gradient.addColorStop(0.9, 'rgba(255, 255, 255, 0.9)');
    gradient.addColorStop(1, 'rgba(255, 255, 255, 0.1)');    // End color (100%)

    // ctx.fillStyle = "rgba(12, 12, 12, 0.1)"; 
    ctx.fillStyle = gradient; 
    ctx.fillRect(translucent_x_pos, 0, translucent_rec_x_size, translucent_rec_y_size);

    // opaque black border
    const t_border_width = 3;
    ctx.fillStyle = 'rgb(255, 255, 255)';
    ctx.fillRect(1080, 0, t_border_width, translucent_rec_y_size)

    // WRITE Player Clicked's NAME
    var shift_name_y_over = 430;
    var x_shift_over = 1100;

    // black shadow add
    ctx.shadowColor = 'rgba(0, 0, 0, 0.8)';
    ctx.shadowBlur = 3;
    ctx.shadowOffsetX = -1;
    ctx.shadowOffsetY = 1;

    // name
    var text_name_to_display = (player_clicked + ". " + player_Clicked_Name);

    var bolden_text = 5;
    for (let i = 0; i < bolden_text; i++) {
        ctx.font = "40px Arial";
        ctx.strokeStyle = 'rgb(251, 250, 250)';
        ctx.strokeText(text_name_to_display, x_shift_over, shift_name_y_over);
        ctx.fillStyle = 'rgb(252, 248, 248)';
        ctx.fillText(text_name_to_display, x_shift_over, shift_name_y_over);
        
        // country and points
        ctx.font = "35px Arial";
        ctx.fillStyle = 'rgb(250, 250, 250)';
        ctx.drawImage(img_country, 1100, shift_name_y_over + 15, 70, 35);
        ctx.fillText("Points: " + players_points, 1190, shift_name_y_over + 45);
    
        ctx.font = "16px Arial";
        ctx.fillStyle = 'rgb(246, 242, 242)';
        // ctx.fillText("Top player on Leaderboard", x_shift_over + 30, 585 + shift_name_y_over);
    }

    
    // black shadow remove
    ctx.shadowColor = "white";
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;
    
    /** Have to recalculate the src link based off of hall_of_fame_bibletar_svg */
    img_background.src = "./images/background" + hall_of_fame_bibletar_svg[1] + ".svg";
    img_eyes.src = "./images/eyes" + hall_of_fame_bibletar_svg[6] + ".svg";
    img_noses.src = "./images/noses" + hall_of_fame_bibletar_svg[8] + ".svg";
    if (hall_of_fame_clicked_is_a_boy == true) {
        /**You might be wondering why include face as well, because women's necks are in
         * fact visibily thinner, and men's necks are in fact visibly thicker, also
         * women sometimes put on makeup, which means their mouths = lips will be
         * different colors, also there are also some other differences which i will leave
         * up to the professionals
         */
        img_face.src = "./images/face_men" + hall_of_fame_bibletar_svg[2] + ".svg";
        img_shirt.src = "./images/shirt_men" + hall_of_fame_bibletar_svg[3] + ".svg";
        img_glasses.src = "./images/glasses_men" + hall_of_fame_bibletar_svg[4] + ".svg";
        img_hats.src = "./images/hats_men" + hall_of_fame_bibletar_svg[5] + ".svg";
        img_eyebrows.src = "./images/eyebrows_men" + hall_of_fame_bibletar_svg[7] + ".svg";
        img_mouths.src = "./images/mouths_men" + hall_of_fame_bibletar_svg[9] + ".svg";
        img_hair.src = "./images/hair_men" + hall_of_fame_bibletar_svg[10] + ".svg";
    } else {
        if (hall_of_fame_clicked_is_a_girl == true) {
            img_face.src = "./images/face_women" + hall_of_fame_bibletar_svg[2] + ".svg";
            img_shirt.src = "./images/shirt_women" + hall_of_fame_bibletar_svg[3] + ".svg";
            img_glasses.src = "./images/glasses_women" + hall_of_fame_bibletar_svg[4] + ".svg";
            img_hats.src = "./images/hats_women" + hall_of_fame_bibletar_svg[5] + ".svg";
            img_eyebrows.src = "./images/eyebrows_women" + hall_of_fame_bibletar_svg[7] + ".svg";
            img_mouths.src = "./images/mouths_women" + hall_of_fame_bibletar_svg[9] + ".svg";
            img_hair.src = "./images/hair_women" + hall_of_fame_bibletar_svg[10] + ".svg";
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
        var specific_drawing = hall_of_fame_bibletar_svg[type_of_drawing];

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

            if (hall_of_fame_clicked_is_a_boy == true) {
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
                if (hall_of_fame_clicked_is_a_girl == true ) {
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
            if (hall_of_fame_clicked_is_a_boy == true ) {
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
                if (hall_of_fame_clicked_is_a_girl == true) {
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
            if (hall_of_fame_clicked_is_a_boy == true) {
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
                if (hall_of_fame_clicked_is_a_girl == true) {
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
            if (hall_of_fame_clicked_is_a_boy == true) {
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
                if (hall_of_fame_clicked_is_a_girl == true) {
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

    var shift_bibletar_x_over = 130;
    var shift_bibletar_y_over = -15;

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

function additional_text_display () {

    // white shadow add
    ctx.shadowColor = "black";
    ctx.shadowBlur = 10;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;

    var bolden_text = 2;
    for (let i = 0; i < bolden_text; i++) {
        const message_1 = "Congrats, you're on the podium";
        const message_2 = "A message from the Bible.io Team";
        const fill_color_1 = 'rgb(255, 200, 0)';
        const fill_color_2 = 'rgb(0, 251, 255)';
        const x_pos_1 = 1120;
        const x_pos_2 = 1170;
        const y_pos_1 = 55;
        const y_pos_2 = 75;
        ctx.font = "23px Arial";
        ctx.strokeStyle = 'rgb(0, 0, 0)';
        ctx.strokeText(message_1, x_pos_1, y_pos_1);
        ctx.fillStyle = fill_color_1;
        ctx.fillText(message_1, x_pos_1, y_pos_1);
    
        ctx.font = "15px Arial";
        ctx.strokeStyle = 'rgb(0, 0, 0)';
        ctx.strokeText(message_2, x_pos_2, y_pos_2);
        ctx.fillStyle = fill_color_2;
        ctx.fillText(message_2, x_pos_2, y_pos_2);
        
    }



    // white shadow remove
    ctx.shadowColor = "white";
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;
}

const time_left_text = document.getElementById('time-left-text');
function show_time_left () {
    const date = new Date();
    // 0 to 23
    const hour = date.getHours();
    // 0 to 59
    const minute = date.getMinutes();
    // 0 to 59
    const second = date.getSeconds();

    function format_time_correctly () {
        var hours_left = (24 - (hour + 1));
        var minutes_left = (60 - (minute + 1));
        var seconds_left = (60 - (second + 1));
        if (minutes_left < 10) {
            minutes_left = "0" + minutes_left;
        }
        if (seconds_left < 10) {
            seconds_left = "0" + seconds_left;
        }
        return (hours_left + ": " + minutes_left + ": " + seconds_left);
    }

    time_left_text.innerText = format_time_correctly();

}

function display_date() {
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
    function format_date_display() {
        var display_date = (day_of_the_week + ", " + month_in_text + " " +  day_of_month + ", " + year + " | " + real_hours + ":" + extra_zero + minutes + " " + time_of_day)
        return display_date;
    }

    var date_display = format_date_display();
    ctx.fillStyle = 'rgb(83, 83, 83)';
    ctx.fillRect(0, 0, 390, 30);
    ctx.font = "20px Arial";
    ctx.fillStyle = 'rgb(255, 255, 255)';

    // black shadow add
    ctx.shadowColor = 'rgb(8, 8, 8)';
    ctx.shadowBlur = 3;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;


    var bolden_text = 3;
    for (let i = 0; i < bolden_text; i++) {
        ctx.fillText(date_display, 10, 20);
    }

    // black shadow remove
    ctx.shadowColor = "white";
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;
}


/** For some reason, the person in first place isn't showing upon the onloading of the hall of fame page
 * these variables help with that
 */
var get_first_place_person_to_show = 0;
//  the thing is kind of stubbon so I'm setting it to 100
const dont_overwhelm_site = 100;
function drawGame() {
    // blue background
    ctx.fillStyle = 'rgb(189, 189, 190)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    backgroundColorScreen();
    update_HTML_Text_And_Data_Information();
    loadingBox();
    figure_out_whether_hall_of_fame_click_is_a_boy_or_a_girl();
    playerClickedBibletar();
    update_hall_of_fame();
    live_Display_Slider();
    additional_text_display();
    show_time_left();
    display_date();
    displayMouseX_and_MouseY(1100, canvas.height - 15);
    how_to_print_saved_photo_of_the_bibleio_hall_of_fame();

    if(get_first_place_person_to_show < dont_overwhelm_site) {
        change_top_player_display(1);
    }
    if (get_first_place_person_to_show < dont_overwhelm_site) {
        get_first_place_person_to_show += 1;
    }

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