// Lorsque l'utilisateur fait défiler la page
window.onscroll = function() {
    var navbar = document.querySelector('.navbar');
    if (window.pageYOffset > 0) {
        navbar.classList.add('fixed');  // Ajoute la classe 'fixed' quand on scrolle
    } else {
        navbar.classList.remove('fixed');  // Supprime la classe 'fixed' quand on est en haut
    }
};
