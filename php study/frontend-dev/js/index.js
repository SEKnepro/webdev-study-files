document.addEventListener("DOMContentLoaded", function(){
    var container = document.querySelector('.popup');
    var sendButton = document.querySelector('.popup__btn');
    var popupButtons = document.querySelectorAll('.open-popup');
    for (let i = 0; i < popupButtons.length; i++) {
            popupButtons[i].addEventListener('click', function(){
                container.style.display = 'flex';
            });
    }

    function closePopup() {
        container.style.display = 'none';
    }


    container.addEventListener('click', function(event){
            if(event.target == container) {
                container.style.display = 'none';
            }
    });

    sendButton.addEventListener('click', function(){
        closePopup();
    });
});