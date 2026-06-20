from selenium import webdriver
from selenium.webdriver.common.keys import Keys
from selenium.webdriver.chrome.service import Service

# Create a Chrome service object
chrome_service = Service("path_to_chromedriver")  # Replace "path_to_chromedriver" with the path to your chromedriver executable

# Connect to the existing Chrome session
chrome_options = webdriver.ChromeOptions()
chrome_options.debugger_address = "localhost:9222"  # Use the address where Chrome DevTools Protocol is running

# Start Chrome WebDriver with the existing session
driver = webdriver.Chrome(service=chrome_service, options=chrome_options)

# Navigate to Twitter search page for a particular hashtag
hashtag = "your_hashtag_here"
driver.get(f"https://twitter.com/search?q=%23{hashtag}&src=typed_query")

# Extract the HTML content of the timeline
timeline_html = driver.execute_script("return document.body.innerHTML")

# Quit the browser (optional if you want to keep the session open)
# driver.quit()

# Write the extracted HTML content into your HTML page
with open("twitter_timeline.html", "w", encoding="utf-8") as file:
    file.write(timeline_html)

print("Twitter timeline HTML saved successfully.")
