import $ from 'jquery';
import './styles.css';

console.log(`jQuery ${$.fn.jquery}`);

let incrementEnabled = true;

// Event handling
const enableIncrementButton = () => {
  incrementEnabled = true;
  $("#increment-count").on("click.increment", () => {
    const $counter = $("#event-count");
    const count = parseInt($counter.val());
    $counter.val(count+1)
  })
}

const disableIncrementButton = () => {
  incrementEnabled = false;
  $("#increment-count").off("click.increment");
}

enableIncrementButton();

$("#increment-count").one("click.first", () => {
  console.log("First Increment")
})

$("#reset-count").on("click.reset", () =>
  $("#event-count").val(0)
)

$("#event-count").on("dblclick", function () {
  const cur = parseInt($(this).val());
  $(this).val(cur > 0 ? cur - 1 : 0)
})

const $disableButton = $("<button>").attr("type", "button").text("Disable").addClass("secondary");
$("#increment-count").parent().append($disableButton)

$disableButton.on("click", function () {
  if (incrementEnabled){
    $(this).text("Enable").removeClass("secondary");
    disableIncrementButton();
  } else {
    $(this).text("Disable").addClass("secondary");
    enableIncrementButton();
  }
})

const $previewElement = $("<p class='preview_msg'>").text("Welcome Guest!")
const $input = $("#event-name");

$input.parent().append($previewElement)

// $input.on("input keydown", function (event) {
//   let cur = $(this).val().trim();
//   if (event.key === "Enter" && cur){
//     console.log(cur)
//     $(this).val("")
//     cur = "";
//   }
//   const name = cur ? cur : "Guest"
//   $previewElement.text(`Welcome ${name}!`)
// })

const updateGreeting = () => {
  const name = $input.val().trim() || "Guest";
  $previewElement.text(`Welcome ${name}!`);
};

$input.on("input", updateGreeting);

$input.on("keydown", function (event) {
  const name = $(this).val().trim();

  if (event.key === "Enter" && name) {
    console.log(name);
    $(this).val("").trigger("input");
  }
});


const $preferredViewSelect = $("#event-view");
const $previewElement2 = $("<p class='preview_msg'>").text($preferredViewSelect.val())

$preferredViewSelect.parent().append($previewElement2);

$preferredViewSelect.on("change", function () {
  $previewElement2.text($(this).val())
})

// Dynamic Dom Elements

const $addItemButton = $("#add-item")

const $newItemInput = $("#new-item")

const $itemList = $("#dynamic-items")

const getItemCount = () => {
  return $itemList.children().length;
}

const $header = $("#dynamic-title");

const $itemCountElement = $("<span class='item-count'>").text(`${getItemCount()} items`);

$header.append($itemCountElement);

const updateCount = () => {
  $itemCountElement.text(`${getItemCount()} items`)
}

const appendNewItem = () => {
  const text = $newItemInput.val().trim();
  if (text){
    const $newElement = $("<li>").append(
      $("<span>").text(text),
      $("<button>").attr("type", "button").attr("class", "delete-item secondary").text("Delete").attr("aria-label", `Delete ${text}`)
    )

      $itemList.append($newElement)
      $newItemInput.val("");
      $newItemInput.trigger("focus");
      updateCount();
  }
}

$addItemButton.on("click.append", appendNewItem)

$newItemInput.on("keydown", function (event) {
  if (event.key === "Enter"){
    appendNewItem();
  }
})

$itemList.on("click", ".delete-item", function () {
  $(this).closest("li").remove();
  updateCount();
})


// Classes and CSS

const $cardsContainer = $("#style-cards")

$cardsContainer.on("click", function (event) {
  const $card = $(event.target).closest("article")
  if ($card.is("article")){
      $card.toggleClass("highlighted");
  }
})

const highlightOrReset = (highlight) => {
  $cardsContainer.children().each((index, element) => {
   $(element).toggleClass("highlighted", highlight)
  })
}

$("#highlight-cards").on("click", () => highlightOrReset(true))

$("#reset-cards").on("click", () => highlightOrReset(false))

$cardsContainer.children().each((index, element) => {
  $(element).on("mouseenter", function () {
    const outerWidth = $(element).outerWidth();
    const height = $(element).height();
    const $newElement = $("<p class='card-info'>")
      .text(`Height: ${height}, Outer Width: ${outerWidth}`)
    $(element).append($newElement)
  })
  $(element).on("mouseleave", function () {
    $(this).find($("p.card-info")).remove();
  })
})

//Effects and animations

const $effectsPanel = $("#effects-panel")

$("#fade-panel").on("click", function () {
  $effectsPanel.fadeTo(400, 0)
})

let slideState = false;

$("#slide-panel").on("click", function () {
  $effectsPanel.animate({
    marginLeft: slideState ? "0px" : "100px"
  }, 400)
  slideState = !slideState;
  $effectsPanel.clearQueue()
})

$("#show-panel").on("click", function () {
  $effectsPanel.fadeTo(400, 1)
  $effectsPanel.clearQueue()
})