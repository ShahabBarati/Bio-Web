$(function(){

    $('#main-buttom').click(function () { 
        $('main').slideToggle();
    });

    $('.usless-a').click(function (e) { 
        e.preventDefault();
    });

    $('.nested-list-show').click(function (e) { 
        e.preventDefault()
        $('#nested-list').slideToggle();
    });

    $('.contact-modal').click(function (e) { 
        e.preventDefault();
        $('#modal').fadeIn();
    });

    $('.tggle').click(function () { 
        $('#modal').fadeOut();
    });

    $('#modal .modals-social-acc-btn').click(function (e) { 
        e.preventDefault();
        $('#modal .modals-social-acc').slideToggle();
        // if ($('#modal .modals-social-acc').css('display','none')) {
        //     $('.tggle1').slideIn(50);
        //     $('.tggle2').slideIn(100);
        //     $('.tggle3').slideIn(150);
        // }else if($('#modal .modals-social-acc').css('display','block')){
        //     $('.tggle1').slideOut();
        //     $('.tggle2').slideOut();
        //     $('.tggle3').slideOut();
        // }
        
    });

    $(window).scroll(function(){
        if ($(this).scrollTop()>=468){
            $('#logo img').attr('src', 'logo/log/Untitled-.png');
            $('#show-menu').css('color','#2f2f2f')
            $('nav a').css('color','#2f2f2f')
            $('nav').css('background','#f5f5f5');
        }else{
            $('#logo img').attr('src', 'logo/log/Untitled.png');
            $('#show-menu').css('color','#f5f5f5')
            $('nav a').css('color','#f5f5f5')
            $('nav').css('background-color','#2f2f2f');
        }
    })
    
})

