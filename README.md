# CBC SmartLearn Kenya

AI-Powered Competency-Based Learning and School Management Platform for Kenyan Primary Schools.

## Features

- **School Management**: Register and manage schools, classes, and academic years
- **User Management**: Role-based access for administrators, teachers, students, and guardians
- **Class Management**: Create and manage classes with teacher assignments
- **Student Management**: Enroll students, track attendance, and manage profiles
- **Assignment Management**: Create, assign, and track assignments with various question types
- **Assessment System**: Formative and summative assessments with automatic grading
- **Competency Tracking**: Monitor learning outcomes and identify students needing support
- **CBC Curriculum**: Full digitization of the Kenyan Competency-Based Curriculum (Grades 1-5)
- **Intervention Plans**: Create and track intervention plans for struggling students
- **Notifications**: Automated notifications for assignments, deadlines, and achievements
- **Parent Portal**: Allow parents to view student progress and reports

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: Custom JWT-based auth with bcrypt
- **Storage**: Supabase for file storage
- **Styling**: Tailwind CSS
- **UI Components**: Custom components with Tailwind
- **Forms**: React Hook Form with Zod validation
- **Charts**: Recharts for data visualization
- **Tables**: TanStack Table for data tables

## Getting Started

### Option 1: Using Docker (Recommended)

**Prerequisites:**
- Docker installed on your machine
- Docker Compose installed

**Installation:**

1. Clone the repository:
```bash
git clone https://github.com/bonie254/cbc-smartlearn-kenya.git
cd cbc-smartlearn-kenya
```

2. Create environment file:
```bash
cp .env.example .env
```

Edit `.env` with your configuration (for Docker, use these defaults):
```env
DATABASE_URL="postgresql://postgres:postgres@postgres:5432/cbc_smartlearn?schema=public"
NEXT_PUBLIC_SUPABASE_URL="your-supabase-project-url"
NEXT_PUBLIC_SUPABASE_ANON_KEY="your-supabase-anon-key"
SUPABASE_SERVICE_ROLE_KEY="your-supabase-service-role-key"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
NODE_ENV="production"
```

3. Build and start the containers:
```bash
docker-compose up -d --build
```

4. Run database migrations (inside the app container):
```bash
docker-compose exec app npx prisma migrate deploy
```

5. Access the application:
Open [http://localhost:3000](http://localhost:3000) in your browser.

**Useful Docker Commands:**
- View logs: `docker-compose logs -f`
- Stop containers: `docker-compose down`
- Restart containers: `docker-compose restart`
- Access container shell: `docker-compose exec app sh`

### Option 2: Manual Installation

**Prerequisites:**
- Node.js 18+ installed
- PostgreSQL database
- Supabase account (for file storage)

**Installation:**

1. Clone the repository:
```bash
git clone https://github.com/bonie254/cbc-smartlearn-kenya.git
cd cbc-smartlearn-kenya
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

Edit `.env` with your configuration:
```env
DATABASE_URL="postgresql://postgres:password@localhost:5432/cbc_smartlearn?schema=public"
NEXT_PUBLIC_SUPABASE_URL="your-supabase-project-url"
NEXT_PUBLIC_SUPABASE_ANON_KEY="your-supabase-anon-key"
SUPABASE_SERVICE_ROLE_KEY="your-supabase-service-role-key"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
NODE_ENV="development"
```

4. Run database migrations:
```bash
npx prisma migrate dev --name init
```

5. Generate Prisma client:
```bash
npx prisma generate
```

6. Start the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── api/               # API routes
│   ├── auth/              # Authentication pages
│   └── dashboard/         # Dashboard pages
├── lib/                   # Utility libraries
│   ├── auth.ts           # Authentication utilities
│   ├── prisma.ts         # Prisma client
│   ├── supabase.ts       # Supabase client
│   └── utils.ts          # Helper functions
├── services/             # Business logic services
│   ├── assignment.service.ts
│   ├── class.service.ts
│   ├── school.service.ts
│   ├── user.service.ts
│   └── competency.service.ts
└── types/                 # TypeScript type definitions
```

## Database Schema

The application uses a comprehensive database schema with the following main entities:

- **School**: School information and settings
- **User**: User accounts with role-based access
- **Class**: Class information and enrollments
- **StudentProfile**: Student-specific information
- **TeacherProfile**: Teacher-specific information
- **GuardianProfile**: Guardian information
- **Assignment**: Assignments and questions
- **Assessment**: Assessments and attempts
- **CompetencyProgress**: Learning outcome tracking
- **InterventionPlan**: Student intervention plans

See `prisma/schema.prisma` for the complete schema.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Deployment

### Vercel

1. Push your code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

### Manual Deployment

```bash
npm run build
npm start
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the MIT License.

## Support

For support, please open an issue on GitHub or contact the development team.
