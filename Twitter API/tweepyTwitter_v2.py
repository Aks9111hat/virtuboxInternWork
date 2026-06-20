# import tweepy

# # Your Twitter API v2 Bearer Token
# BEARER_TOKEN = 'AAAAAAAAAAAAAAAAAAAAAO6cuQEAAAAAaSLN3GdIsIuopvlM%2F6ogyZJQ1w8%3DqdZkUJOXuC81Ea9s7GEMBk1YToSqeELY6ZDJzJatf2YMGTpjl2'

# # Authenticate to Twitter using the Bearer Token
# client = tweepy.Client(bearer_token=BEARER_TOKEN)

# # Verify authentication
# try:
#     user = client.get_me()
#     if user:
#         print(f"Authenticated as: {user.data['username']}")
#     else:
#         print("Authentication failed.")
# except tweepy.TweepyException as e:
#     print(f"Error: {e}")


import tweepy

# Your Twitter API v2 Bearer Token
BEARER_TOKEN = 'AAAAAAAAAAAAAAAAAAAAAO6cuQEAAAAAaSLN3GdIsIuopvlM%2F6ogyZJQ1w8%3DqdZkUJOXuC81Ea9s7GEMBk1YToSqeELY6ZDJzJatf2YMGTpjl2'

# Authenticate to Twitter using the Bearer Token
client = tweepy.Client(bearer_token=BEARER_TOKEN)

# Fetch user information
try:
    user = client.get_user(username='Akshat Srivastava')
    if user:
        print(f"Authenticated as: {user.data['username']}")
    else:
        print("Authentication failed.")
except tweepy.TweepyException as e:
    print(f"Error: {e}")
