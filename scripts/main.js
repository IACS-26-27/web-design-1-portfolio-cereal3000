// When you add a portfolio interaction, write a short comment explaining
// what a visitor does and what changes on the page.
let clickCount = 0;


document
  .querySelector('#button')
  .addEventListener("click",
    function (evt) {
      console.log('click!');
      clickCount = clickCount + 1;
      if (clickCount == 15) {
        window.alert('AAaah!')
      }
      setTimeout(
        //Do this later
        function () {

          clickCount = clickCount - 1
        },
        //1000 ms later
        1000
      )
    }
  )

