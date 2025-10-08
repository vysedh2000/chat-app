import prisma from "../../loaders/prisma";

export class UserRepository {
	public async createUser(email: string, username: string, auth_id?: string) {
		return prisma.user.create({
			data: {
				username: username,
			},
		});
	}
	public async updateUser(email?: string, username?: string, name?: string) {
		return prisma.user.updateMany({
			where: {
				username: username,
			},
			data: {
				username: username,
			},
		});
	}
	public async findByAuthId(auth_id: string) {
		const data = await prisma.user.findFirst({
			where: {
				auth_id: auth_id,
			},
		});
		console.log(data);
		return data;
	}
}
