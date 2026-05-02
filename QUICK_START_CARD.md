# 🎯 QUICK START CARD - Print or Bookmark This!

## AI Ethics & Bias Detection System - Quick Reference

---

## ⚡ **FASTEST START (Docker) - 3 Commands**

```bash
docker-compose up -d
docker-compose ps
# Open: http://localhost
```

**Status: Ready in 30 seconds!**

---

## 💻 **WINDOWS LOCAL - 5 Steps**

```bash
# 1. Run setup (Terminal 1)
setup.bat

# 2. MongoDB (Terminal 1 after setup)
mongod

# 3. Flask (Terminal 2)
cd backend && venv\Scripts\activate && python app.py

# 4. Express (Terminal 3)
npm run dev

# 5. React (Terminal 4)
cd frontend && npm start

# Open: http://localhost:3000
```

---

## 🍎 **macOS/Linux LOCAL - 5 Steps**

```bash
# 1. Run setup
bash setup.sh

# 2. MongoDB (Terminal 1)
mongod

# 3. Flask (Terminal 2)
cd backend && source venv/bin/activate && python app.py

# 4. Express (Terminal 3)
npm run dev

# 5. React (Terminal 4)
cd frontend && npm start

# Open: http://localhost:3000
```

---

## ✅ **Verify Services Running**

| Service | URL | Expected Response |
|---------|-----|------------------|
| Frontend | http://localhost:3000 | Dashboard page loads |
| Backend | http://localhost:3001/api/health | `{"status":"online"}` |
| Flask | http://localhost:5000/api/health | `{"status":"healthy"}` |
| MongoDB | mongosh | Connection success |

---

## 🎨 **Design Colors**

```
Deep Purple:      #6C63FF  (Primary)
Neon Blue:        #00C9FF  (Secondary)
Soft Pink:        #FF6FD8  (Accent)
Dark Background:  #0F172A  (Base)
Success Green:    #2ED573  (Positive)
Warning Red:      #FF4757  (Negative)
```

---

## 📁 **Key Files**

| File | Purpose |
|------|---------|
| `frontend/src/App.js` | Main React app |
| `server.js` | Express backend |
| `backend/app.py` | Flask ML service |
| `docker-compose.yml` | Docker setup |
| `.env` | Configuration |
| `START_HERE.md` | Full guide |

---

## 🔧 **Common Fixes**

| Issue | Fix |
|-------|-----|
| Port already in use | `lsof -i :3000` then `kill -9 PID` |
| MongoDB won't connect | `mongod` in separate terminal |
| Dependencies missing | `npm install` or `pip install -r requirements.txt` |
| Docker won't start | `docker-compose build --no-cache` |
| React won't load | Hard refresh: `Ctrl+Shift+R` |

---

## 🚀 **Service Ports**

```
Frontend:   3000 (dev) or 80 (docker)
Backend:    3001
Flask:      5000
MongoDB:    27017
```

---

## 📊 **System Architecture**

```
React Frontend (Port 3000)
         ↓
Express Backend (Port 3001)
       ↙       ↘
   MongoDB    Flask
   (27017)    (5000)
```

---

## 🎯 **Main Features**

✅ Upload CSV files  
✅ Detect AI bias  
✅ Calculate fairness metrics  
✅ Generate reports  
✅ Visualize results  
✅ Export data  

---

## 📚 **Documentation**

- `START_HERE.md` - Quick start (READ THIS FIRST)
- `DEPLOYMENT_SETUP.md` - Detailed setup guide
- `INTEGRATION_TESTING.md` - Testing guide
- `QUICK_REFERENCE.md` - Developer reference
- `API_DOCUMENTATION.md` - API endpoints

---

## 🆘 **Need Help?**

1. Check `INTEGRATION_TESTING.md` troubleshooting
2. Review logs: `docker-compose logs -f [service]`
3. Verify all services running (use URLs above)
4. Check `.env` configuration

---

## 📦 **Tech Stack**

| Layer | Technology | Version |
|-------|-----------|---------|
| Frontend | React | 18.2.0 |
| Styling | Tailwind CSS | 3.3.0 |
| Animation | Framer Motion | 10.16.0 |
| Charts | Recharts | 2.10.0 |
| Backend | Express | 4.18.2 |
| Database | MongoDB | 7.0 |
| ML | Flask | 2.3.3 |
| ML Lib | Scikit-learn | 1.3.0 |
| Fairness | Fairlearn | 0.9.0 |
| Fairness | AIF360 | 0.5.0 |

---

## ⚡ **Quick Commands**

```bash
# Docker
docker-compose up -d              # Start all
docker-compose ps                 # Check status
docker-compose logs -f            # View logs
docker-compose down               # Stop all

# Frontend
cd frontend && npm start           # Dev server
npm run build                      # Production build

# Backend
npm run dev                        # Dev with nodemon
npm start                          # Production

# Flask
python app.py                      # Run Flask
pip install -r requirements.txt    # Install deps

# MongoDB
mongod                             # Start
mongosh                            # Connect
```

---

## 🎓 **Usage Workflow**

1. **Upload** → Drag CSV file
2. **Select** → Choose sensitive attribute
3. **Analyze** → Click "Upload & Analyze"
4. **Review** → View bias metrics
5. **Mitigate** → Apply mitigation
6. **Report** → Download PDF

---

## 🔐 **Security Notes**

- Don't commit `.env` file
- Change JWT_SECRET in production
- Use MongoDB Atlas for cloud
- Enable HTTPS in production
- Set strong database passwords

---

## 📊 **Expected Performance**

- Frontend load: < 3 seconds
- API response: < 500ms
- Model training: < 2 minutes
- Bias calculation: < 5 seconds

---

## ✨ **Features**

✅ Modern UI with animations  
✅ Real-time charts  
✅ Dark theme  
✅ Responsive design  
✅ PDF reports  
✅ Fairness metrics  
✅ SHAP explanations  
✅ Multi-algorithm support  

---

## 🎉 **Status: PRODUCTION READY**

Everything is configured and ready to use immediately.

**Choose your setup method:**
- Docker: 30 seconds
- Local: 5-10 minutes

---

## 📞 **File Locations**

```
/ (root)
├── frontend/        React app
├── backend/         Flask ML service
├── server.js        Express backend
├── docker-compose.yml
├── .env
├── setup.bat        (Windows)
├── setup.sh         (macOS/Linux)
└── START_HERE.md    (READ FIRST)
```

---

## 🚀 **START NOW!**

**Choose one:**

A) **Docker (Easiest)**
```bash
docker-compose up -d
```

B) **Windows Local**
```bash
setup.bat
```

C) **macOS/Linux Local**
```bash
bash setup.sh
```

Then open: **http://localhost**

---

**That's it! System will be ready in minutes.** ✅

*Good luck detecting bias and building ethical AI!* 💚

---

**Last Updated:** April 20, 2024  
**Status:** ✅ Complete & Production Ready  
**Version:** 1.0.0
