import { DataSource } from 'typeorm';
import { Admin } from '../../auth/entities/admin.entity';
import { hashPassword } from '../../common/utils/password';

export async function seedAdmin(ds: DataSource) {
  const repo = ds.getRepository(Admin);
  if ((await repo.count()) > 0)
    return console.log('- admins: sudah ada, dilewati');
  await repo.save(
    repo.create({
      username: 'admin',
      passwordHash: await hashPassword('admin123'),
    }),
  );
  console.log('- admins: username admin, password admin123');
}
