import mongoose from 'mongoose';
import connectDB from './db';
import {
  Role,
  User,
  Doctor,
  SlotConfig,
  Blog,
  ResearchPaper
} from '../models';
import { hashPassword } from './auth';

import defaultRoles from '../data/roles.json';
import defaultDoctors from '../data/doctors.json';
import defaultBlogs from '../data/blogs.json';
import defaultPapers from '../data/research_papers.json';
import defaultSlotConfig from '../data/slot_config.json';

let hasSeeded = false;

export async function ensureDatabaseSeeded(force = false) {
  if (hasSeeded && !force) {
    return { success: true, message: 'Already verified' };
  }

  try {
    await connectDB();

    // Clean up any legacy analytics records with null id causing index conflicts
    try {
      await mongoose.connection.collection('analyticsevents').deleteMany({ id: null });
    } catch (_) {}

    // Always keep Blog collection strictly synchronized with the clinical documents
    const allowedSlugs = defaultBlogs.map((b) => b.slug);
    await Blog.deleteMany({ slug: { $nin: allowedSlugs } });
    for (const b of defaultBlogs) {
      await Blog.findOneAndUpdate(
        { slug: b.slug },
        { $set: b },
        { upsert: true, returnDocument: 'after' }
      );
    }

    // 1. Roles
    const roleCount = await Role.countDocuments();
    if (roleCount === 0) {
      console.log('[Seed] Seeding default roles...');
      await Role.insertMany(defaultRoles);
      console.log(`[Seed] ${defaultRoles.length} roles initialized.`);
    }

    // 2. Users
    const userCount = await User.countDocuments();
    if (userCount === 0) {
      console.log('[Seed] Seeding default staff accounts...');
      const adminRole = await Role.findOne({ slug: 'admin' });
      const managerRole = await Role.findOne({ slug: 'manager' });
      const nurseRole = await Role.findOne({ slug: 'nurse' });
      const receptionRole = await Role.findOne({ slug: 'receptionist' });
      const doctorRole = await Role.findOne({ slug: 'doctor' });

      const adminHash = await hashPassword(process.env.ADMIN_PASSWORD || 'Admin@123');
      const defaultPasswordHash = await hashPassword('Nirvaya@123');

      const staffUsers = [
        {
          id: 'usr-admin-01',
          name: process.env.ADMIN_NAME || 'Super Administrator',
          email: (process.env.ADMIN_EMAIL || 'admin@nirvaya.com').toLowerCase(),
          phone: '9826012345',
          passwordHash: adminHash,
          roleId: adminRole ? adminRole.id : 'role-admin',
          isActive: true,
          lastLoginAt: new Date().toISOString()
        },
        {
          id: 'usr-manager-01',
          name: 'Ramesh Sharma',
          email: 'manager@nirvaya.com',
          phone: '9826023456',
          passwordHash: defaultPasswordHash,
          roleId: managerRole ? managerRole.id : 'role-manager',
          isActive: true,
          lastLoginAt: null
        },
        {
          id: 'usr-nurse-01',
          name: 'Sunita Verma',
          email: 'nurse@nirvaya.com',
          phone: '9826034567',
          passwordHash: defaultPasswordHash,
          roleId: nurseRole ? nurseRole.id : 'role-nurse',
          isActive: true,
          lastLoginAt: null
        },
        {
          id: 'usr-reception-01',
          name: 'Pooja Tiwari',
          email: 'reception@nirvaya.com',
          phone: '9826045678',
          passwordHash: defaultPasswordHash,
          roleId: receptionRole ? receptionRole.id : 'role-receptionist',
          isActive: true,
          lastLoginAt: null
        },
        {
          id: 'usr-doctor-01',
          name: 'Dr. Sandhya Gaur',
          email: 'doctor.sandhya@nirvaya.com',
          phone: '9826056789',
          passwordHash: defaultPasswordHash,
          roleId: doctorRole ? doctorRole.id : 'role-doctor',
          isActive: true,
          lastLoginAt: null
        }
      ];

      await User.insertMany(staffUsers);
      console.log(`[Seed] ${staffUsers.length} staff user accounts created.`);
    }

    // 3. Doctors
    const doctorCount = await Doctor.countDocuments();
    if (doctorCount === 0) {
      console.log('[Seed] Seeding doctors directory...');
      await Doctor.insertMany(defaultDoctors);
      console.log(`[Seed] ${defaultDoctors.length} doctors seeded.`);
    } else {
      // Sync primary director profile if stale seeded fee/specialties exist, and ensure valid image paths
      const primaryDefault = defaultDoctors.find((d) => d.id === 'doc-sandhya-01');
      if (primaryDefault) {
        await Doctor.updateOne(
          {
            id: 'doc-sandhya-01',
            $or: [
              { consultationFee: 800 },
              { 'specialties.0': 'Vitreoretinal Surgery (Vitrectomy)' },
              { biography: { $regex: 'highest-volume retina centre', $options: 'i' } },
              { designation: 'Ophthalmologist & Vitreoretinal Surgeon' },
              { qualification: 'MD (AIIMS New Delhi), DNB, FVRS, FAICO Retina (Gold Medalist)' }
            ]
          },
          {
            $set: {
              designation: primaryDefault.designation,
              qualification: primaryDefault.qualification,
              specialties: primaryDefault.specialties,
              consultationFee: primaryDefault.consultationFee,
              biography: primaryDefault.biography,
              education: primaryDefault.education
            }
          }
        );
      }
      await Doctor.updateMany(
        { $or: [{ image: { $regex: '\\.webp$' } }, { image: null }, { image: '' }] },
        { $set: { image: '/assets/dr-sandhya-gaur-portrait.jpg' } }
      );
    }

    // 4. Slot Configuration
    const slotCount = await SlotConfig.countDocuments();
    if (slotCount === 0) {
      console.log('[Seed] Seeding slot configuration...');
      await SlotConfig.create(defaultSlotConfig);
      console.log('[Seed] Slot configuration seeded.');
    }


    // 6. Research Papers
    const paperCount = await ResearchPaper.countDocuments();
    if (paperCount === 0) {
      console.log('[Seed] Seeding research papers...');
      await ResearchPaper.insertMany(defaultPapers);
      console.log(`[Seed] ${defaultPapers.length} research papers seeded.`);
    }

    hasSeeded = true;
    return { success: true, message: 'Database verified / seeded' };
  } catch (err) {
    console.warn('[Seed] Note: Seed check failed (or Atlas connecting in fallback):', err.message);
    return { success: false, error: err.message };
  }
}
