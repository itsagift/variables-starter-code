/**
 * Here's an example of how we can use variables in a videogame.
 */
/**
 * We have a variable for "lives", which is helpfully named "lives".
 */
let lives = 0
/**
 * YOUR TURN: 
 * 
 * 1. We want to always start the game with 5 lives. Change the "set lives" block to accomplish this.
 * 
 * 2. Show the lives variable to make sure it worked. 
 * 
 * a. We want this variable to *always* be showing.
 * 
 * b. We also want an icon to make sure we can tell what information is being shown. Come up with one that represents lives and show that.
 * 
 * 3. Create a new variable to track the value of the player's score.
 * 
 * 4. What should the score be at the start of the game? Add a block that resets this.
 * 
 * 5. Now, add an icon for the score that appears after the "lives" variable is shown
 * 
 * 6. Show the score variable after the score icon.
 * 
 * BONUS: Add a player name variable and show it. This should be a string.
 */
basic.forever(function () {
    basic.showIcon(IconNames.Heart)
    basic.showString("" + (lives))
})
