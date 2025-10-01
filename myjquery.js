$(document).ready(function () {
    console.log('hello javascript');

    $('selecter').action();
    $('p').click();

    $('p').click(function () {
        console.log('you click p', this);
    });
    // selecter -- 1--element , 2--id , 3--class

    // id selecter11
    $('#a1').click();

    // class selecter
    $('.a2').click();

    $('*').click()

    // console.log('i am new file now');
    
    //event in jquery
    // MouseEvent = click, dblclick , mouseenter,Mouselive 
    // KeyboardEvent = keypress , keydown, MediaKeyStatusMap
    // form events = Submit ,change , focus , blur 
    // document / window events = load ,resize ,scroll, unload

     $('p').dblclick(function () {
        console.log('you  double click on  p', this);
    });

     $('p').mouseenter(function () {
        console.log('you  double click on  p', this);
    });

     $('p').hover(function () {
        console.log('you  hover on   p', this);
    });

    // demoing the on method 
    $('p').on(
        {
            click: function () {
                console.log('thanks for clicking', this);
            },
            mouseleave: function () {
                console.log("mouseleave");
            }
        })

    $('#a12').hide(1000, function () {
        console.log("hidden");
    });
    $('#a12').show(1000, function () {
        console.log("show");
    });

    $('#but').click(1000, function(){
        $('#a12').toggle(1000);
    })

    //------ fadeIn , fadeOut ,fadetoggle fadeto 

    $('#but').click( function(){      
        $('#a12').fadeOut(1000);
    })

    $('#but').click( function(){    
        $('#a12').fadeIn(1000);
    })

    $('#but').click( function(){    
        $('#a12').fadeToggle(1000);
    })

    $('#but').click( function(){    
        $('#a12').fadeTo(1000);
    })


    //---- slide method 
    $('#a12').slideUp(1000 , function(){
        console.log('done')
    })
    $('#a12').slideDown(1000 , function(){
        console.log('done1')
    })
    $('#a12').slideToggle(1000, function(){
        console.log('done2')
    })


    //----  animate function  in jquery
    $('#a12').animate({
        opacity: '0.3',
        height: '150px',
        width: '350px'
    }, "200000")

    $("#a12").animate({opacity:0.3}, 4000);
    $("#a12").animate({opacity:0.9},1000);
    $("#a12").animate({width:'350px'},12000);

    $('#ta').val('hello');
    $('#inp').val('hello');
    $('#a12').empty();
    $('#a12').text('hello jquery');
    $('#inp').remove();
    $('#a12').addClass('hello');
    $('#a12').removeClass('hello');

    // -- css
    $('#a12').css('background-color', 'red');

    // AJAX USING JQUERY
    $.get('https://code.jquery.com/jquery-3.7.1.js', function (data, status) { alert(data); })
    $.get('https://code.jquery.com/jquery-3.7.1.js', function (data, status) { alert(status); })

    $.post('https://code.jquery.com/jquery-3.7.1.js',
        { name: 'd', Channel: 'd' },
        function (data, status) { alert(status) });
});

