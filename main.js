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

$(".interact").draggable({containment: ".viewport", scroll:false});

$(".btn1").click(
    function(){
        $(".goblin-box").toggleClass("visible");
    }
);