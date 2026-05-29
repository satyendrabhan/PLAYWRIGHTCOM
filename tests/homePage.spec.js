const {text, expect} =require('@playwright/test')

test('Verify the url of the page', async ({page})=>{
    page.goto('https://demoblaze.com/')
    //fetch the title
    const pageTitle = page.title()
    console.log('Page Title is',pageTitle)
    
})
