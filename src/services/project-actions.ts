"use server"
import prisma from "@/lib/prisma";

export async function getProjects() {
    try {
        const projects = await prisma.project.findMany({
            include: {
                manager: true, // Загружаем данные менеджера из Profile
                _count: {
                    select: { tasks: true } // Считаем количество задач в проекте
                }
            }
        });
        return projects;
    } catch (error) {
        console.error("Ошибка при получении проектов:", error);
        return [];
    }
}