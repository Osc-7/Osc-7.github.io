/*
* Greedy Navigation
*
* http://codepen.io/lukejacksonn/pen/PwmwWV
*
*/

var $nav = $('#site-nav');
var $btn = $('#site-nav button');
var $vlinks = $('#site-nav .visible-links');
var $vlinks_persist_tail = $vlinks.children("*.persist.tail");
var $hlinks = $('#site-nav .hidden-links');

var breaks = [];

function availableWidth() {
  var limit = document.documentElement.clientWidth;
  var wrap = document.querySelector(".masthead__inner-wrap");
  if (wrap) limit = Math.min(limit, wrap.clientWidth);
  // Leave room for the menu button, which is hidden until something overflows.
  return limit - 52;
}

function isPhone() {
  return window.innerWidth < 800;
}

function stash(item) {
  $hlinks.prepend(item);
}

function restoreAll() {
  while ($hlinks.children().length) {
    var item = $hlinks.children().first();
    if ($vlinks_persist_tail.length) item.insertBefore($vlinks_persist_tail);
    else item.appendTo($vlinks);
  }
  breaks = [];
}

function updateNav() {

  // Phones: never measure. Safari reports the stretched row as "fitting",
  // which leaves the menu button off the right edge of the screen.
  if (isPhone()) {
    while ($vlinks.children("*:not(.persist)").length) {
      stash($vlinks.children("*:not(.persist)").last());
    }
    $btn.removeClass("hidden");
    breaks = [];
  } else if (breaks.length === 0 && $hlinks.children().length) {
    restoreAll();
  }

  var availableSpace = availableWidth();

  // The visible list is overflowing the nav
  if (!isPhone() && $vlinks.width() > availableSpace) {

    while ($vlinks.width() > availableSpace && $vlinks.children("*:not(.persist)").length > 0) {
      // Record the width of the list
      breaks.push($vlinks.width());

      // Move item to the hidden list
      $vlinks.children("*:not(.persist)").last().prependTo($hlinks);

      availableSpace = availableWidth();

      // Show the dropdown btn
      $btn.removeClass("hidden");
    }

    // The visible list is not overflowing
  } else if (!isPhone()) {

    // There is space for another item in the nav
    while (breaks.length > 0 && availableSpace > breaks[breaks.length - 1]) {
      // Move the item to the visible list
      if ($vlinks_persist_tail.children().length > 0) {
        $hlinks.children().first().insertBefore($vlinks_persist_tail);
      } else {
        $hlinks.children().first().appendTo($vlinks);
      }
      breaks.pop();
    }

    // Hide the dropdown btn if hidden list is empty
    if (breaks.length < 1) {
      $btn.addClass('hidden');
      $btn.removeClass('close');
      $hlinks.addClass('hidden');
    }
  }

  // Keep counter updated
  $btn.attr("count", breaks.length);

  // update masthead height and the body/sidebar top padding
  var mastheadHeight = $('.masthead').height();
  $('body').css('padding-top', mastheadHeight + 'px');
  if ($(".author__urls-wrapper button").is(":visible")) {
    $(".sidebar").css("padding-top", "");
  } else {
    $(".sidebar").css("padding-top", mastheadHeight + "px");
  }

}

// Window listeners

$(window).on('resize', function () {
  updateNav();
});
window.addEventListener("orientationchange", updateNav);
var orientation = window.screen && window.screen.orientation;
if (orientation && orientation.addEventListener) {
  orientation.addEventListener("change", updateNav);
}
if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(updateNav);
}

$btn.on('click', function () {
  $hlinks.toggleClass('hidden');
  $(this).toggleClass('close');
});

updateNav();