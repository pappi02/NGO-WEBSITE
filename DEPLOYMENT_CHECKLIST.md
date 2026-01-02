# 🚀 Quick Deployment Checklist - Environment Variables Method

**Admin authentication now uses environment variables for permanent admin accounts.**

---

## ✅ Step 1: Configure Admin Credentials

### Local Development
- [ ] Create `.env` file in project root (if not exists)
- [ ] Add admin credentials:

```env
# Super Admin Credentials
VITE_SUPER_ADMIN_USERNAME=superadmin
VITE_SUPER_ADMIN_PASSWORD=REMOVED

# Regular Admin Credentials
VITE_ADMIN_USERNAME=admin
VITE_ADMIN_PASSWORD=REMOVED

# Session Configuration  
VITE_SESSION_TIMEOUT=7200000  # 2 hours
```

- [ ] Save the file
- [ ] Restart dev server: `npm run dev`

---

## ✅ Step 2: Configure Vercel Production

- [ ] Go to Vercel Dashboard → Your Project
- [ ] Navigate to **Settings** → **Environment Variables**
- [ ] Add these variables:
  - `VITE_SUPER_ADMIN_USERNAME` = `superadmin`
  - `VITE_SUPER_ADMIN_PASSWORD` = `REMOVED`
  - `VITE_ADMIN_USERNAME` = `admin`
  - `VITE_ADMIN_PASSWORD` = `REMOVED`
  - `VITE_SESSION_TIMEOUT` = `7200000`
- [ ] Set environment to **Production**
- [ ] Click **Save**
- [ ] Trigger a new deployment

---

## ✅ Step 3: Test Authentication

### Local Testing
- [ ] Open browser and go to http://localhost:5173
- [ ] Navigate to Admin page
- [ ] Click "Login" button
- [ ] Test Super Admin:
  - Username: `superadmin`
  - Password: `REMOVED`
- [ ] Should successfully log in ✅
- [ ] Logout
- [ ] Test Regular Admin:
  - Username: `admin`
  - Password: `REMOVED`
- [ ] Should successfully log in ✅
- [ ] Check Admin Dashboard:
  - [ ] Can view admins (read-only)
  - [ ] Cannot add/edit/delete admins (permanent)
  - [ ] Can manage blogs, projects, events
- [ ] ✅ Works locally!

### Production Testing
- [ ] Wait for Vercel deployment to complete
- [ ] Visit your production site
- [ ] Login with both admin accounts
- [ ] Verify both work correctly
- [ ] ✅ Production ready!

---

## ✅ Step 4: Security Checklist

- [ ] `.env` file is in `.gitignore` (already configured)
- [ ] Never commit `.env` to git
- [ ] Change default passwords in production
- [ ] Keep credentials secure
- [ ] Only share admin credentials with trusted team members
- [ ] Consider rotating passwords periodically

---

## 📝 Notes

### Two Permanent Admins
- **Super Admin** (`superadmin`): Full access
- **Regular Admin** (`admin`): Full access

### No Admin Management
- Admins cannot be added, edited, or deleted through the UI
- To change credentials, update environment variables and redeploy
- No password reset functionality (passwords are permanent unless changed in env)

### Session Management
- Sessions expire after 2 hours of inactivity
- Users must log in again after session expires
- Session data stored in browser localStorage

---

## 🎯 Quick Reference

### Login URLs
- Local: http://localhost:5173/admin
- Production: https://your-domain.vercel.app/admin

### Default Credentials
- Super Admin: `superadmin` / `REMOVED`
- Admin: `admin` / `REMOVED`

### Important Files
- `/workspaces/NGO-WEBSITE/.env` - Local environment variables
- `/workspaces/NGO-WEBSITE/.env.example` - Template (safe to commit)
- `/workspaces/NGO-WEBSITE/src/hooks/useAuth.js` - Authentication logic

---

## ⚠️ Troubleshooting

### Can't log in
- Check environment variables are set correctly
- Verify username and password match exactly (case-sensitive)
- Check browser console for errors
- Clear browser cache and localStorage

### Changes not reflecting
- Restart dev server after changing `.env`
- Redeploy to Vercel after changing production env vars
- Clear browser cache

### Session expired
- Log in again
- Session timeout is 2 hours by default
- Can be changed via `VITE_SESSION_TIMEOUT` env var

---

✅ **Ready to Deploy!**
