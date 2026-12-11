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

// $cardsContainer.on("click", function (event) {
//   const $card = $(event.target).closest("article")
//   if ($card.is("article")){
//       $card.toggleClass("highlighted");
//   }
// })

$cardsContainer.on("click", "article", function() {
  $(this).toggleClass("highlighted")
})

const highlightOrReset = (highlight) => {
  $cardsContainer.children().toggleClass("highlighted", highlight)
}

$("#highlight-cards").on("click", () => {
  let allHighlighted = true
  $cardsContainer.children().each((index,element) => {
    if (!$(element).hasClass("highlighted")){
      allHighlighted = false;
    }
  })

  if (allHighlighted){
      highlightOrReset(false)
  } else {
    highlightOrReset(true)
  }

})

$("#reset-cards").on("click", () => highlightOrReset(false))

$cardsContainer.children().on("mouseenter", function () {
  const outerWidth = $(this).outerWidth();
  const outerHeight = $(this).height();
  const $newElement = $("<p class='card-info'>")
    .text(`Outer Height: ${outerHeight}, Outer Width: ${outerWidth}`)
  $(this).append($newElement)
  })
  .on("mouseleave", function () {
    $(this).find("p.card-info").remove();
  })

//Effects and animations

const $effectsPanel = $("#effects-panel")

$("#fade-panel").on("click", function () {
  $effectsPanel.fadeTo(400, 0)
})

let slideState = false;

$("#slide-panel").on("click", function () {
  $effectsPanel.stop(true, false).animate({
    marginLeft: slideState ? "0px" : "100px"
  }, 400)
  slideState = !slideState;
})

$("#show-panel").on("click", function () {
  $effectsPanel.fadeTo(400, 1)
  $effectsPanel.clearQueue()
})

const $treeDescendant = $(".tree-descendant")

$treeDescendant.closest(".tree-parent").css({
  border: "1px solid black"
})

$treeDescendant.siblings("h4").text("broo")


$("#traversal-first-child").next().css({
  backgroundColor: "#bfffaf"
})

$("#traversal-second-child").prev().find("h4").text("Noooo")

$(".tree-parent").on("click", function (event) {
  const $div = $(event.target).closest("div")
  if ($div.hasClass("tree-child")){
    $div.toggleClass("highlighted")
    if ($div.hasClass("highlighted")){
      $div.siblings().removeClass("highlighted")
    }
  }
})

$("#traversal-parent")
  .children("#traversal-first-child")
    .children()
      .first().text("cools").end()
      .last().text("cooler").end()
    .end()
  .next()
    .children()
      .first().text("coolest").end()
      .last().text("bruhh")

const $scrollButton = $("<button>").text("Scroll to top of page").css({
  marginTop: "10px",
  backgroundColor: "blue"
});

$("#traversal-parent").append($scrollButton);

$scrollButton.on("click", function () {
  $("html, body").animate({
    scrollTop: 0
  }, 500);
})

// Exercise 4

// Form handling

//O thank goodness.
$("button").css({
  cursor: "pointer"
})

$("#send-message").attr("type", "submit")

$("#contact-message").val("")

const $success = $("<p id='success-msg'>").text("Successfully sent message!").css({
  paddingTop: "10px"
})

$("#contact-form").on("submit", function (event) {
  event.preventDefault()
  const $name = $(this).find("#contact-name")
  const nameMissing = !$name.val().trim()

  const $email = $(this).find("#contact-email")
  const emailInvalid = $email[0].validationMessage

  const $password = $(this).find("#contact-password")
  const invalidPassword = $password[0].validationMessage
    || $password.val().length < 8

  const $message = $(this).find("#contact-message")
  const invalidMessage = $message.val().trim().length < 10

  if (nameMissing || emailInvalid || invalidPassword || invalidMessage){
     $(this).find("input, textarea").trigger("input");
    return;
  } else {
    const serialArray = $(this).serializeArray()
    const data = Object.fromEntries(serialArray.map(
      ({name, value}) => [name, value]
    ))
    console.log(data)
    this.reset()

    $(this).append($success);
    setTimeout(() => {
      $success.remove()
    },3000)
  }
})

$("#contact-name").on("input", function () {
  if (!$(this).val().trim()){
    $(this).next().text("Name is empty")
  } else {
    $(this).next().text("")
  }
})

$("#contact-email").on("input", function () {
  $("#success-msg").remove()
  const emailValidation = this.validationMessage
  $(this).next().text(emailValidation)
})

$("#contact-password").on("input", function () {
  const passwordValidation = this.validationMessage
  const passwordLength = $(this).val().length;
  const $error = $(this).next();
  if (passwordValidation) {
    $error.text(passwordValidation)
  } else if (passwordLength < 8){
    $error.text("Minimum of 8 characters")
  } else {
    $error.text("")
  }
})

$("#contact-message").on("input", function () {
  const msgValidation = this.validationMessage
  const msgLength = $(this).val().trim().length;
  const $error = $(this).next()
  if (msgValidation){
    $error.text(msgValidation)
  } else if (msgLength < 10){
    $error.text("At least 10 characters.")
  } else {
    $error.text("")
  }
})

let loading = false;

const $loadButton = $("#load-users")
const $loadingUsers = $("#users-loading")

const $usersPanel = $("#users-results")

const createUser = (name, email, company) => {
  const $newUser = $("<div class='user-card'>");
    $newUser.append($("<p>").text(name))
    $newUser.append($("<p>").text(email))
    $newUser.append($("<p>").text(`Company: ${company.name}`))
    $newUser.append($("<p>").text(company.catchPhrase))

    return $newUser
}

const loadUsers = () => {
  if (!loading){
    loading = true
    $loadButton.prop("disabled", true)
    $loadingUsers.prop("hidden", false)
    $("#users-error").empty()
      $.ajax({
        url: "https://jsonplaceholder.typicode.com/users",
        method: "GET"
      })
      .done(function (users){
        $usersPanel.empty()
        users.forEach(user => {
          const $newUser = createUser(user.name, user.email, user.company)
          $usersPanel.append($newUser)
        })
      })
      .fail(function (xhr, status, error) {
        $("#users-error").text(`Request failed: ${xhr.status} ${error}`)
      })
      .always(function () {
        loading = false;
        $loadButton.prop("disabled", false)
        $loadingUsers.prop("hidden", true)
      })
  } else {
    return
  }
}

$loadButton.on("click", loadUsers)



$("#accordion-overview").on("click", function () {

  const expanded = $(this).attr("aria-expanded") === "true"

  const nextState = !expanded

  const $notes = $("#accordion-notes")

  $(this).attr("aria-expanded", nextState)

  $("#accordion-overview-panel").attr("hidden", !nextState)

  $notes.attr("aria-expanded", "false")
  $("#accordion-notes-panel").attr("hidden", true)

})

$("#accordion-notes").on("click", function () {

  const expanded = $(this).attr("aria-expanded") === "true"

  const nextState = !expanded

  const $overview = $("#accordion-overview")

  $(this).attr("aria-expanded", nextState)

  $("#accordion-notes-panel").attr("hidden", !nextState)

  $overview.attr("aria-expanded", "false")
  $("#accordion-overview-panel").attr("hidden", true)

})

$("#open-modal").on("click", function () {
  $("#practice-modal")[0].showModal()
})

$("#close-modal").on("click", function () {
  $("#practice-modal")[0].close()
})


const $products = $("article.product-card");
const $categoryButtons = $("button.category-filter");
const $searchInput = $("#product-search");

const applyFilters = () => {
  const search = $searchInput.val().trim().toLowerCase();

  const category = $categoryButtons
    .filter('[aria-pressed="true"]')
    .data("category");

  $products.each(function () {
    const $product = $(this);

    const name = $product.find("h3").text().toLowerCase();

    const matchesSearch = name.includes(search);

    const matchesCategory =
      category === "all" ||
      $product.data("category") === category;

    $product.toggle(matchesSearch && matchesCategory);
  });
};

$searchInput.on("input", applyFilters);

$categoryButtons.on("click", function () {
  $categoryButtons
    .attr("aria-pressed", false)
    .addClass("secondary");

  $(this)
    .attr("aria-pressed", true)
    .removeClass("secondary");

  applyFilters();
});