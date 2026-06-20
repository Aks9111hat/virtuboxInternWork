import tweepy

# Your Twitter API credentials
CONSUMER_KEY = 'apSMYaHCGwaN6tF03KH42QKUp'
CONSUMER_SECRET = 'HQbeWOhBaKtOCYoKPhaK7ygb3PU408G9bkThyEiejpmms9BjPQ'
ACCESS_TOKEN = '1768496419436949504-H87Wv909vO5AaNopPcSHKAYCO3TfK5'
ACCESS_TOKEN_SECRET = 'C8IIN7prUHpHlXqG1CNCKiP3HGqabPa5nJddYf7MHPG7X'

# Authenticate to Twitter
auth = tweepy.OAuth1UserHandler(CONSUMER_KEY, CONSUMER_SECRET, ACCESS_TOKEN, ACCESS_TOKEN_SECRET)
api = tweepy.API(auth)

# Verify authentication
try:
    user = api.verify_credentials()
    if user:
        print(f"Authenticated as: {user.screen_name}")
    else:
        print("Authentication failed.")
except tweepy.TweepyException as e:
    print(f"Error: {e}")

