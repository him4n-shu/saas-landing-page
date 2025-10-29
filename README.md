# SaaS Landing + Sign-Up Flow

A complete SaaS-style landing page with email verification flow built with Next.js 14, Tailwind CSS, MongoDB, and Nodemailer.

## 🚀 Features

- **Modern Landing Page**: Conversion-optimized design with hero, features, testimonials, and pricing sections
- **User Registration**: Complete sign-up form with client-side validation
- **Email Verification**: Secure email verification flow using JWT tokens
- **Database Integration**: MongoDB with Mongoose for user management
- **Email Service**: Nodemailer integration with Gmail SMTP
- **Responsive Design**: Mobile-first design with Tailwind CSS
- **Thank You Dashboard**: Post-verification success page

## 🛠️ Tech Stack

- **Frontend**: Next.js 14 (App Router), React 19, Tailwind CSS
- **Backend**: Next.js API Routes, MongoDB, Mongoose
- **Authentication**: JWT tokens, bcryptjs for password hashing
- **Email**: Nodemailer with Gmail SMTP
- **Icons**: Heroicons
- **Styling**: Tailwind CSS

## 📋 Prerequisites

- Node.js 18+ 
- MongoDB (local or cloud)
- Gmail account with App Password

## 🚀 Quick Start

### 1. Clone and Install

```bash
git clone <your-repo-url>
cd saas-landing-page
npm install
```

### 2. Environment Setup

Create a `.env.local` file in the root directory:

```env
# MongoDB Connection
MONGODB_URI=mongodb://localhost:27017/saas-landing-page

# JWT Secret for verification tokens
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

# Email Configuration (Gmail SMTP)
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
EMAIL_FROM=your-email@gmail.com
```

### 3. Gmail Setup

1. Enable 2-Factor Authentication on your Gmail account
2. Generate an App Password:
   - Go to Google Account settings
   - Security → 2-Step Verification → App passwords
   - Generate a new app password for "Mail"
   - Use this password in `EMAIL_PASS`

### 4. Database Setup

Make sure MongoDB is running locally or update `MONGODB_URI` to your cloud database.

### 5. Run the Application

```bash
npm run dev
```

Visit `http://localhost:3000` to see the landing page.

## 📁 Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── signup/
│   │   │   └── route.js          # User registration API
│   │   └── verify/
│   │       └── route.js          # Email verification API
│   ├── verify/
│   │   └── page.js               # Verification status page
│   ├── thank-you/
│   │   └── page.js               # Post-verification dashboard
│   ├── layout.js                 # Root layout
│   └── page.js                   # Landing page
├── lib/
│   ├── mongodb.js                # Database connection
│   └── email.js                  # Email service
└── models/
    └── User.js                   # User schema
```

## 🔄 User Flow

1. **Landing Page**: User visits the homepage with sign-up form
2. **Registration**: User fills out form and submits
3. **Email Sent**: System sends verification email with JWT token
4. **Email Verification**: User clicks link in email
5. **Verification**: System validates token and marks user as verified
6. **Thank You**: User sees success page with next steps

## 🎨 Customization

### Styling
- Modify `src/app/globals.css` for global styles
- Update Tailwind classes in components for design changes
- Colors and branding can be updated in the component files

### Email Template
- Customize email template in `src/lib/email.js`
- Update HTML structure and styling as needed

### Database Schema
- Modify `src/models/User.js` to add/remove user fields
- Update validation in API routes accordingly

## 🔒 Security Features

- Password hashing with bcryptjs (12 salt rounds)
- JWT tokens for email verification (24-hour expiry)
- Input validation and sanitization
- Email uniqueness validation
- Secure environment variable handling

## 🚀 Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Connect repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

### Other Platforms

- Ensure MongoDB is accessible from your deployment platform
- Update `NEXTAUTH_URL` in environment variables
- Configure email settings for production

## 📧 Email Configuration

The app uses Gmail SMTP for sending verification emails. For production, consider:

- **SendGrid**: Professional email service
- **AWS SES**: Scalable email service
- **Mailgun**: Developer-friendly email API

Update `src/lib/email.js` to use your preferred email service.

## 🐛 Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Check if MongoDB is running
   - Verify `MONGODB_URI` in `.env.local`

2. **Email Not Sending**
   - Verify Gmail App Password is correct
   - Check if 2FA is enabled on Gmail
   - Ensure `EMAIL_USER` and `EMAIL_PASS` are set

3. **JWT Token Error**
   - Verify `JWT_SECRET` is set in environment
   - Check token expiry (24 hours)

## 📝 License

MIT License - feel free to use this project for your own SaaS applications!

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

---

**Happy coding! 🚀**