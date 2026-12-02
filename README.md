# ☕ Get Me a Chai

A full-stack crowdfunding platform where fans support their favourite creators with small payments. Creators get a public page, a dashboard to manage their profile and payment settings, and a live list of their top supporters.

**🔗 Live demo:** [get-me-a-chai-khaki-seven.vercel.app](https://get-me-a-chai-khaki-seven.vercel.app)

> ⚠️ Payments run in **Razorpay test mode**, so no real money is charged.

---

## ✨ Features

- **Public creator pages** that anyone can visit and share
- **Top supporters list** showing who has backed each creator
- **Multi-provider OAuth login** (Google, GitHub, LinkedIn, and more) using NextAuth.js
- **Creator dashboard** to manage profile details and Razorpay payment settings
- **Razorpay payment integration** (test mode) with live payment totals for each creator
- **Responsive UI** built with Tailwind CSS
- **Deployed on Vercel**

## 🛠️ Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js, React.js |
| Authentication | NextAuth.js (OAuth) |
| Database | MongoDB |
| Payments | Razorpay (test mode) |
| Styling | Tailwind CSS |
| Hosting | Vercel |

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18 or later
- A [MongoDB](https://www.mongodb.com/) database (local or Atlas)
- A [Razorpay](https://razorpay.com/) account (test mode keys)
- OAuth credentials for the providers you want to enable

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/Addithakur23/get-me-a-chai.git
cd get-me-a-chai

# 2. Install dependencies
npm install

# 3. Create your environment file (see below)
cp .env.example .env.local

# 4. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Environment Variables

Create a `.env.local` file in the project root and add your own values:

```env
# Database
MONGODB_URI=your_mongodb_connection_string

# NextAuth
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your_random_secret

# OAuth providers (add the ones you use)
GITHUB_ID=your_github_client_id
GITHUB_SECRET=your_github_client_secret
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
LINKEDIN_CLIENT_ID=your_linkedin_client_id
LINKEDIN_CLIENT_SECRET=your_linkedin_client_secret

# Razorpay (test mode)
NEXT_PUBLIC_KEY_ID=your_razorpay_test_key_id
KEY_SECRET=your_razorpay_test_key_secret
```

> Never commit your `.env.local` file. Keep it in `.gitignore`.

## 💳 Testing Payments

The app uses Razorpay's **test mode**. On the payment screen you can use Razorpay's test card:

- **Card number:** `4111 1111 1111 1111`
- **Expiry:** any future date
- **CVV:** any 3 digits

See the [Razorpay test card docs](https://razorpay.com/docs/payments/payments/test-card-details/) for more test options.

## 📁 How It Works

1. A creator signs in with an OAuth provider and sets up their profile from the dashboard.
2. Their public page becomes available for anyone to visit.
3. A supporter picks an amount and pays through Razorpay.
4. The payment is recorded, and the creator's total and top-supporters list update.

## 🌐 Deployment

The project is deployed on [Vercel](https://vercel.com/). To deploy your own copy:

1. Push the repository to GitHub.
2. Import it into Vercel.
3. Add the environment variables above in the Vercel project settings (set `NEXTAUTH_URL` to your live URL).
4. Deploy.

## 🔮 Future Improvements

- Live Razorpay payments after account verification
- Supporter messages and payment history
- Email notifications for creators

## 👤 Author

**Aditya Pundhir**

- GitHub: [@Addithakur23](https://github.com/Addithakur23)
- LinkedIn: [addi-thakur-105351321](https://www.linkedin.com/in/addi-thakur-105351321)
- Email: [pundhiraditya428@gmail.com](mailto:pundhiraditya428@gmail.com)

---

⭐ If you like this project, consider giving it a star!
