/**
 * 数据库连接配置（占位文件）
 * 未来可以集成 Prisma, MongoDB, PostgreSQL 等
 */

// 这里可以配置数据库连接
// 例如使用 Prisma:
// import { PrismaClient } from '@prisma/client'
// export const db = new PrismaClient()

// 或者使用 MongoDB:
// import { MongoClient } from 'mongodb'
// const client = new MongoClient(process.env.DATABASE_URL!)
// export const db = client.db()

export const db = {
  // 占位对象，后续可以添加实际的数据库连接
  connected: false,
};
