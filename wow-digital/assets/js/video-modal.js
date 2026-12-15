/* Pop-up do vídeo do hero: o botão "Watch video" abre o vídeo com controlos e som num <dialog>. */
(function () {
	'use strict';
	var trigger = document.querySelector( '.wow-hero__watch' );
	if ( ! trigger || typeof HTMLDialogElement === 'undefined' ) {
		if ( trigger ) { trigger.hidden = true; }
		return;
	}

	var dialog = document.createElement( 'dialog' );
	dialog.className = 'wow-video-modal';
	dialog.setAttribute( 'aria-label', 'Vídeo' );
	dialog.innerHTML = '<button type="button" class="wow-btn wow-video-modal__close">Close</button>'
		+ '<video class="wow-video-modal__video" controls playsinline preload="none"></video>';
	document.body.appendChild( dialog );

	var video = dialog.querySelector( 'video' );
	var closeBtn = dialog.querySelector( '.wow-video-modal__close' );

	function lenis( fn ) {
		if ( window.wowLenis && typeof window.wowLenis[ fn ] === 'function' ) { window.wowLenis[ fn ](); }
	}

	trigger.addEventListener( 'click', function () {
		if ( ! video.getAttribute( 'src' ) ) { video.src = trigger.getAttribute( 'data-video-src' ); }
		video.currentTime = 0;
		lenis( 'stop' );
		dialog.showModal();
		var p = video.play();
		if ( p && p.catch ) { p.catch( function () { /* o utilizador carrega em play */ } ); }
	} );

	closeBtn.addEventListener( 'click', function () { dialog.close(); } );

	// Clicar fora do vídeo (no fundo) fecha.
	dialog.addEventListener( 'click', function ( e ) {
		if ( e.target === dialog ) { dialog.close(); }
	} );

	dialog.addEventListener( 'close', function () {
		video.pause();
		lenis( 'start' );
		trigger.focus();
	} );
}() );
