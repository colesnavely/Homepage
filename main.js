// $(".projects").click(
//     function(){
//         $(".two").toggleClass("visible");
//     }
// );

// $(".exercises").click(
//     function(){
//         $(".four").toggleClass("visible");
//     }
// );

$(".one").hover(
    function(){
        $(".two").toggleClass("visible");
        $(".projects").toggleClass("green");
    }
);

$(".three").hover(
    function(){
        $(".four").toggleClass("visible");
        $(".exercises").toggleClass("green");
    }
);

$(".two").hover(
    function(){
        $(".two").toggleClass("visible");
    }
);

$(".four").hover(
    function(){
        $(".four").toggleClass("visible");
    }
);

$(".interact").draggable({containment: ".viewport", scroll:false, grid: [16,16], stack:".interact", snap:true});

$(".btn1").click(
    function(){
        $(".goblin-box").toggleClass("visible");
    }
);

$(".favicon-container").click(
    function(){
        $(".textbox").toggleClass("visible");
    }
);

$(".resize").draggable({containment: ".viewport", scroll:false, grid: [16,16], stack:".interact", snap:true}).resizable({grid:[16,16]});