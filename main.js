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

$(".projects").hover(
    function(){
        $(".two").toggleClass("visible");
    }
);

$(".exercises").hover(
    function(){
        $(".four").toggleClass("visible");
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