import { Menu, rem, Avatar, Switch } from '@mantine/core';
import { IconUserCircle, IconLogout2, IconSun, IconMoonStars } from '@tabler/icons-react';
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { removeUser } from '../../Slices/UserSlice';
import { removeJwt } from '../../Slices/JwtSlice';
import { setProfile } from '../../Slices/ProfileSlice';
import { useThemeToggle } from '../../hooks/useThemeToggle';

const ProfileMenu = () => {
  const user = useSelector((state: any) => state.user);
  const profile = useSelector((state: any) => state.profile);
  const [opened, setOpened] = useState(false);
  const { isDark, toggleTheme } = useThemeToggle();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(removeJwt());
    dispatch(removeUser());
    dispatch(setProfile({}));
    navigate('/login');
  };

  return (
    <Menu shadow="md" width={220} opened={opened} onChange={setOpened} radius="md">
      <Menu.Target>
        <div className="flex cursor-pointer items-center gap-2.5 px-2 py-1 rounded-full hover:bg-mine-shaft-800/80 transition">
          <div className='xs-mx:hidden text-sm font-medium text-mine-shaft-100'>{user?.name}</div>
          <Avatar
            size={34}
            radius="xl"
            src={profile?.picture ? `data:image/png;base64,${profile.picture}` : "/avatar.png"}
            alt={user?.name || "Profile avatar"}
          />
        </div>
      </Menu.Target>

      <Menu.Dropdown>
        <Menu.Label>{user?.accountType || "Account"}</Menu.Label>
        <Link to="/profile" onClick={() => setOpened(false)}>
          <Menu.Item leftSection={<IconUserCircle style={{ width: rem(15), height: rem(15) }} />}>
            Profile
          </Menu.Item>
        </Link>
        <Menu.Item
          closeMenuOnClick={false}
          onClick={toggleTheme}
          leftSection={isDark ? <IconMoonStars style={{ width: rem(15), height: rem(15) }} /> : <IconSun style={{ width: rem(15), height: rem(15) }} />}
          rightSection={
            <Switch
              checked={isDark}
              onChange={(e) => { e.stopPropagation(); toggleTheme(); }}
              onClick={(e) => e.stopPropagation()}
              size="sm"
              color="brightSun"
              aria-label="Toggle dark mode"
            />
          }
        >
          Dark Mode
        </Menu.Item>
        <Menu.Divider />
        <Menu.Item
          onClick={handleLogout}
          color="red"
          leftSection={<IconLogout2 style={{ width: rem(15), height: rem(15) }} />}
        >
          Logout
        </Menu.Item>
      </Menu.Dropdown>
    </Menu>
  );
};

export default ProfileMenu;
