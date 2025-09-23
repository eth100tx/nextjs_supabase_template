# Database Setup Instructions

## Fix the "Database Disconnected" Issue

The dashboard shows "Database Disconnected" because there are no tables in your Supabase database yet. Here's how to fix it:

### Step 1: Run the SQL Setup Script

1. Go to your [Supabase Dashboard](https://supabase.com/dashboard)
2. Select your project
3. Go to **SQL Editor** (in the left sidebar)
4. Copy and paste the contents of `setup_test_tables.sql` into the editor
5. Click **Run** to execute the SQL

### Step 2: Verify the Setup

After running the SQL script, refresh your dashboard at `http://localhost:3000/protected` and you should see:

- ✅ **Database Status**: "Database Connected" with green indicator
- 📊 **Test Data Section**: Showing 4 sample items from the database

### What the Script Creates

1. **`profiles` table**: User profiles linked to auth users with roles
2. **`test_data` table**: Sample data for testing dashboard functionality
3. **Row Level Security**: Proper security policies
4. **Sample Data**: 4 test items to display on the dashboard

### Troubleshooting

If you still see "Database Disconnected":

1. Check that the SQL script ran without errors
2. Verify your `.env.local` file has the correct Supabase credentials
3. Click "Refresh Status & Data" button on the dashboard
4. Check the browser console for any error messages

### Next Steps

Once the database is connected, you can:
- See real-time database status
- View test data in the dashboard
- Expand the data model for your specific use case
- Add CRUD operations based on user/admin roles