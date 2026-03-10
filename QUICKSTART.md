# Quick Start Guide

## Dashboard Admin - Whisper API Management

### Start the Backend

```bash
cd py-whisper-be
uvicorn app.main:app --reload
```

Backend will run on: `http://localhost:8000`

### Start the Dashboard

```bash
cd dashboard-admin
npm run dev
```

Dashboard will run on: `http://localhost:3008`

### Login

1. Open `http://localhost:3008` in your browser
2. You will be redirected to login page
3. Enter credentials:
   - Username: `admin`
   - Password: `whisper_admin_2026`

### Create API Key

1. After login, you'll see the API Keys page
2. Click "Create New Key"
3. Enter:
   - Name: e.g., "Mobile App"
   - Description: e.g., "API key for iOS application"
4. Copy the generated API key (shown only once!)
5. Use this key for client applications

### View Transcriptions

1. Click "Transcriptions" in the navigation
2. View all transcriptions from all API keys
3. Click "View" to see full transcription details
4. Monitor status: pending, processing, completed, failed

### Test with curl

```bash
# Get your API key from the dashboard first
export API_KEY="your-api-key-here"

# Upload audio file
curl -X POST http://localhost:8000/api/transcribe/upload \
  -H "X-API-Key: $API_KEY" \
  -F "file=@audio.mp3"
```

### Troubleshooting

**Cannot login:**
- Check backend is running on port 8000
- Verify credentials in backend `.env` file

**API key not working:**
- Make sure you copied the full key
- Check key is active in dashboard
- Verify API key format in request header

**Transcriptions not showing:**
- Ensure you have uploaded audio files
- Click refresh button to update list
- Check backend logs for errors

### Production Checklist

- [ ] Change admin password in backend `.env`
- [ ] Set `NEXT_PUBLIC_API_BASE_URL` to production URL
- [ ] Use HTTPS for all connections
- [ ] Configure CORS in backend
- [ ] Set up rate limiting
- [ ] Enable logging and monitoring
- [ ] Use strong JWT secret key
- [ ] Implement backup strategy for database
