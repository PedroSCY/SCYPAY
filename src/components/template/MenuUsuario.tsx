"use client";

import useAuth from "@/data/hooks/useAuth";
import { Avatar, Menu } from "@mantine/core";
import { IconArrowsLeftRight, IconLogout, IconUser } from "@tabler/icons-react";
import Link from "next/link";
import { useState } from "react";

export default function MenuUsuario() {
    const [opened, setOpened] = useState(false);
    const {logout, usuario} = useAuth()

    return (
        <Menu opened={opened} onChange={setOpened} position="bottom-end" offset={10} arrowOffset={16} withArrow>
            <Menu.Target>
                <div className={`flex items-center text-foreground gap-3 cursor-pointer  ${opened ? "md:bg-bg-2/50": "md:bg-bg-1 dark:bg-transparent" }  dark:border-none md:shadow-xs md:border border-border-lv1  md:py-2 md:px-4 rounded-full md:rounded-md hover:scale-101 hover:bg-bg-2/50`}>
                    <div className="hidden md:flex flex-col select-none">
                        <span className="text-sm font-bold">
                            {usuario?.nome}
                        </span>
                        <span className="text-xs text-foreground/60">
                            {usuario?.email}
                        </span>
                    </div>
                    <Avatar size={40} radius="xl" src={usuario?.imagemUrl} />
                </div>
            </Menu.Target>
            <Menu.Dropdown className="">
                <Menu.Label>Usuário</Menu.Label>

                <Menu.Item
                    component={Link}
                    href="/financas"
                    leftSection={<IconArrowsLeftRight size={14} />}
                >
                    Finanças
                </Menu.Item>

                <Menu.Item
                    component={Link}
                    href="/usuario"
                    leftSection={<IconUser size={14} />}
                >
                    Meus Dados
                </Menu.Item>

                <Menu.Divider />

                <Menu.Item
                    color="red"
                    leftSection={<IconLogout size={14} />}
                    onClick={() => logout()}
                >
                    Sair do Sistema
                </Menu.Item>
            </Menu.Dropdown>
        </Menu>
    );
}
