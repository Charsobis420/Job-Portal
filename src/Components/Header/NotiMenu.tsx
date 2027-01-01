import { Indicator, Menu, rem, Notification } from "@mantine/core";
import { IconBell, IconCheck } from "@tabler/icons-react";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { getNotifications, readNotification } from "../../Services/NotiService";

const NotiMenu = () => {
    const navigate = useNavigate();
    const user = useSelector((state: any) => state.user);
    const [notifications, setNotifications] = useState<any[]>([]);
    const [opened, setOpened] = useState(false);

    useEffect(() => {
        if (!user?.id) return;
        getNotifications(user.id)
            .then((res) => setNotifications(Array.isArray(res) ? res : []))
            .catch(() => setNotifications([]));
    }, [user?.id]);

    const unread = (index: number) => {
        const target = notifications[index];
        if (!target) return;
        setNotifications((prev) => prev.filter((_, i) => i !== index));
        readNotification(target.id).catch(() => {});
    };

    return (
        <Menu shadow="md" width={400} opened={opened} onChange={setOpened}>
            <Menu.Target>
                <div className="bg-mine-shaft-900 p-1.5 rounded-full cursor-pointer">
                    <Indicator disabled={notifications.length <= 0} color="brightSun.4" offset={6} size={8} processing>
                        <IconBell stroke={1.5} />
                    </Indicator>
                </div>
            </Menu.Target>

            <Menu.Dropdown>
                <div className="flex flex-col gap-1">
                    {notifications.map((noti: any, index: number) => (
                        <Notification
                            onClick={() => {
                                if (noti.route) navigate(noti.route);
                                unread(index);
                                setOpened(false);
                            }}
                            key={noti.id ?? index}
                            className="hover:bg-mine-shaft-900 cursor-pointer"
                            onClose={() => unread(index)}
                            icon={<IconCheck style={{ width: rem(20), height: rem(20) }} />}
                            color="teal"
                            title={noti.action}
                            mt="md"
                        >
                            {noti.message}
                        </Notification>
                    ))}
                    {notifications.length === 0 && (
                        <div className="text-center text-mine-shaft-300 py-2">No Notifications</div>
                    )}
                </div>
            </Menu.Dropdown>
        </Menu>
    );
};

export default NotiMenu;
