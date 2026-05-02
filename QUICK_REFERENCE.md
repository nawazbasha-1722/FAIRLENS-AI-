# 🚀 Quick Reference Guide

## AI Ethics & Bias Detection System - Developer Quick Reference

---

## 📂 Important Files Location

| File | Purpose | Location |
|------|---------|----------|
| Frontend Package | React dependencies | `frontend/package.json` |
| Backend Server | Express API | `server.js` |
| Flask App | ML service | `backend/app.py` |
| Docker Compose | Full stack | `docker-compose.yml` |
| Configuration | Environment vars | `.env` |
| Tailwind Config | Styling system | `frontend/tailwind.config.js` |
| UI Components | Reusable components | `frontend/src/components/UIComponents.js` |
| API Client | Axios config | `frontend/src/services/api.js` |

---

## 🎯 Common Commands

### Frontend (React)
```bash
cd frontend

# Development
npm start                 # Run dev server on :3000
npm run build            # Production build
npm test                 # Run tests

# Cleanup
rm -rf node_modules
npm install
```

### Backend (Node.js)
```bash
# Development
npm run dev              # Run with nodemon on :3001
npm start                # Run with node

# Install packages
npm install <package>

# Build
npm run build
```

### ML Service (Flask)
```bash
cd backend

# Setup
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# Development
python app.py            # Run on :5000
pip install -r requirements.txt

# Update dependencies
pip freeze > requirements.txt
```

### Docker
```bash
# Build & Start
docker-compose up -d     # Start all services
docker-compose down      # Stop all services
docker-compose logs -f   # View logs

# Individual services
docker-compose up flask  # Just Flask
docker-compose up backend  # Just Node backend

# Rebuild
docker-compose build --no-cache
```

---

## 🌐 Service URLs

| Service | URL | Port |
|---------|-----|------|
| Frontend | http://localhost:3000 | 3000 |
| Frontend (Docker) | http://localhost | 80 |
| Express Backend | http://localhost:3001/api | 3001 |
| Flask API | http://localhost:5000/api | 5000 |
| MongoDB | mongodb://localhost:27017 | 27017 |

---

## 📡 API Endpoints Summary

```
POST   /api/upload                    - Upload CSV file
POST   /api/train-model               - Train ML model
POST   /api/detect-bias               - Calculate bias metrics
POST   /api/evaluate-ethics           - Ethics evaluation
POST   /api/generate-report           - Generate PDF
GET    /api/analyses                  - Get all analyses
GET    /api/analyses/:id              - Get specific analysis
GET    /api/health                    - Health check
```

---

## 🎨 Customization Guide

### Change Color Scheme
Edit `frontend/tailwind.config.js`:
```javascript
colors: {
  deepPurple: '#6C63FF',    // Change primary color
  neonBlue: '#00C9FF',      // Change secondary
  softPink: '#FF6FD8',      // Change accent
  darkBg: '#0F172A',        // Change background
}
```

### Add New UI Component
1. Create in `frontend/src/components/UIComponents.js`
2. Export from same file
3. Import and use in other components

### Add New API Endpoint
1. Create handler in `server.js`
2. Add Axios method in `frontend/src/services/api.js`
3. Call from React component

### Add New ML Model
1. Implement in `backend/src/model_trainer.py`
2. Add to model registry
3. Update API in `backend/app.py`

---

## 🔧 Configuration

### Environment Variables (.env)
```
NODE_ENV=development          # production/development
PORT=3001                     # Express port
MONGODB_URI=mongodb://...     # DB connection
FLASK_API_URL=http://...      # Flask location
JWT_SECRET=...                # Auth secret
MAX_FILE_SIZE=50mb            # Upload limit
```

### Frontend .env.local
```
REACT_APP_API_URL=http://localhost:3001/api
REACT_APP_FLASK_URL=http://localhost:5000/api
REACT_APP_DEBUG=true
```

---

## 🐛 Debugging Tips

### Frontend Issues
```bash
# Clear cache & reinstall
rm -rf node_modules package-lock.json
npm install

# Check port
lsof -i :3000 # macOS/Linux
netstat -ano | findstr :3000  # Windows

# Hard refresh
Ctrl+Shift+R (Cmd+Shift+R on Mac)
```

### Backend Issues
```bash
# Check port
lsof -i :3001

# Check logs
docker-compose logs backend

# Verify Node version
node --version
```

### Flask Issues
```bash
# Check venv activation
which python  # Linux/Mac
where python  # Windows

# Test import
python -c "import flask; print(flask.__version__)"
```

### MongoDB Issues
```bash
# Check if running
mongosh
status mongod  # Windows

# Verify connection
mongo "mongodb://localhost:27017"
```

---

## 📊 File Size Reference

| Component | Uncompressed | Compressed |
|-----------|-------------|-----------|
| React Bundle | ~300KB | ~100KB |
| Frontend deps | ~500MB | - |
| Flask + deps | ~1.2GB | - |
| Node + deps | ~600MB | - |
| Database | ~100MB | - |

---

## 🔐 Security Checklist

- [ ] Change JWT_SECRET in production
- [ ] Enable HTTPS/TLS
- [ ] Set NODE_ENV=production
- [ ] Configure CORS properly
- [ ] Use strong MongoDB password
- [ ] Keep dependencies updated
- [ ] Enable rate limiting
- [ ] Setup API monitoring
- [ ] Regular backups
- [ ] Security headers

---

## 📈 Performance Optimization

### Frontend
- Lazy load components
- Optimize bundle size
- Use React.memo for expensive renders
- Optimize images

### Backend
- Enable caching
- Use connection pooling
- Index MongoDB queries
- Compress responses

### Database
- Add indexes to frequently queried fields
- Archive old data
- Regular maintenance
- Monitor query performance

---

## 🚀 Deployment Checklist

- [ ] Update .env for production
- [ ] Build React app: `npm run build`
- [ ] Test all APIs: `npm test`
- [ ] Setup MongoDB Atlas
- [ ] Setup error logging
- [ ] Configure backups
- [ ] Setup monitoring/alerts
- [ ] Setup SSL certificates
- [ ] Configure CDN
- [ ] Load testing

---

## 📝 Adding Features

### Add New Page
1. Create component: `frontend/src/components/NewPage.js`
2. Add route in `App.js` sidebar
3. Add API endpoint in `server.js`
4. Update API service in `api.js`

### Add New Chart
1. Install Recharts if needed
2. Create chart component
3. Add data from API
4. Style with Tailwind

### Add New Metric
1. Calculate in Flask backend
2. Return in API response
3. Display in React component
4. Add to dashboard

---

## 🔗 Important Links

- [Express.js Docs](https://expressjs.com/)
- [React Docs](https://react.dev/)
- [Flask Docs](https://flask.palletsprojects.com/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)
- [MongoDB Docs](https://docs.mongodb.com/)
- [Docker Docs](https://docs.docker.com/)
- [Recharts](https://recharts.org/)

---

## 💡 Tips & Tricks

### Run Single Service in Docker
```bash
docker-compose up -d mongodb
docker-compose up -d flask
docker-compose up -d backend
```

### View Live Logs
```bash
docker-compose logs -f --all
```

### Access Container Shell
```bash
docker exec -it bias-detection-backend sh
docker exec -it bias-detection-flask bash
```

### Clean Docker
```bash
docker system prune -a
docker volume prune
```

### Test API Directly
```bash
curl http://localhost:3001/api/health
curl -X POST http://localhost:3001/api/upload \
  -F "file=@test.csv" \
  -F "sensitive_attribute=gender"
```

---

## 📋 Maintenance

### Weekly
- Check error logs
- Monitor performance
- Review new issues

### Monthly
- Update dependencies: `npm outdated`
- Database maintenance
- Backup verification

### Quarterly
- Security audit
- Performance review
- Code review

---

## 🆘 Getting Help

1. Check documentation files
2. Review error messages carefully
3. Check logs: `docker-compose logs`
4. Search issues on GitHub
5. Post detailed question with:
   - Error message
   - Steps to reproduce
   - Environment info
   - Expected behavior

---

**Keep this guide handy for quick reference! 🚀**

*Last Updated: April 2024*
