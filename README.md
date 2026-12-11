# OneTeam Digital website: deploy on Vercel

## 1. Set up email (Resend)
1. Create a free account at resend.com and make an API key.
2. To send from your own domain, add and verify `oneteam.digital` in Resend (it gives you DNS records to add).
3. Until the domain is verified, Resend only delivers test mail to the email of the account owner. Sign up with product@oneteam.digital to test.

## 2. Deploy
Option A, command line:
```
npm i -g vercel
cd otd-vercel
vercel                # first deploy, gives a preview URL
vercel env add RESEND_API_KEY production
vercel env add CONTACT_FROM production   # e.g. OTD Website <website@oneteam.digital> (needs a verified domain)
vercel env add CONTACT_TO production     # product@oneteam.digital (optional, this is the default)
vercel --prod
```
Option B, dashboard: push this folder to GitHub, import it at vercel.com/new, then add the same three variables under Project Settings, Environment Variables, and redeploy.

## 3. Test the form
Open the preview URL, send a message, and check product@oneteam.digital (and spam).

## 4. Connect the domain (only when ready)
Your domain currently serves the Wix site. Adding it in Vercel (Settings, Domains) and changing its A/CNAME records replaces that site. Leave MX records alone so email keeps working.

## Notes
- The page is one HTML file with in-page sections. For Google to index the blog and Integrations as separate pages, split them into their own URLs later.
- Sample dashboard numbers are illustrative.
