import $ from 'jquery';
import './styles.css';

console.log(`jQuery ${$.fn.jquery}`);

// Update header
// const $header = $("h1").text();
// console.log($header)
$("h1").text("jQuery is back!");

//Update all paragraphs in exercise section. Bruh.
const $section = $("#dom-selection");
$section.find("p").text("Updated with jQuery")

// log length of list elements
const $liElements = $("li");
// console.log($liElements);
console.log($liElements.length);

// Change the text of the first and last list items independently.
const $firstLi = $("li").first();
const $lastLi = $("li").last();

$firstLi.text("Updated first list element");
$lastLi.text("Updated last list element");

// unhide the nav that contains the last element.
const $mobileNav = $("#mobile-nav").prop("hidden", false);
// console.log($mobileNav)

// Add a new list item containing "Appended item".
const $firstParent = $firstLi.parent();
const $newLiItem = $("<li>").text("Appended Item");
$firstParent.append($newLiItem);

const $lastParent = $lastLi.parent();
const $newLiItem2 = $("<li>").text("Appended Item");
$lastParent.append($newLiItem2)

// Add new list item containing "Prepended item".
const $newLiItem3 = $("<li>").append(
  $("<span>").addClass("prepended").text("Hi there"),
  $("<button>").text("Mysterious Fun!")
)

$firstParent.prepend($newLiItem3);

// Remove an element (3rd li item)
const $firstList = $("#selection-items").children()
//console.log($firstList);
$firstList.eq(2).remove()

//change title of first button
const $firstButton = $("button").eq(0);
// console.log($firstButton)
$firstButton.attr("title", "Click me")

//Modify a property
$("button").last().prop("disabled", true);

//Iterate through elements
$("li").each((index, element) => {
  console.log("index: ", index, "text: ", $(element).text());
})

const liTextArray = $("li").map((index, element) => $(element).text().trim()).get()
console.log(liTextArray);

//update every other li item to have a different background color. Method chaining.
$section.find("li").odd().addClass("oddLi")