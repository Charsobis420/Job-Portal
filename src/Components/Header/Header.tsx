import { ActionIcon, Burger, Button, Drawer, Tooltip } from "@mantine/core";
import { IconAnchor, IconMoon, IconSun, IconX } from "@tabler/icons-react";
import NavLinks, { getNavLinks } from "./NavLinks";
import { Link, useLocation, useNavigate } from "react-router-dom";
import ProfileMenu from "./ProfileMenu";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { getProfile } from "../../Services/ProfileService";
import { setProfile } from "../../Slices/ProfileSlice";
import NotiMenu from "./NotiMenu";
import { jwtDecode } from "jwt-decode";
import { removeUser, setUser } from "../../Slices/UserSlice";
import { removeJwt } from "../../Slices/JwtSlice";
import { setupResponseInterceptor } from "../../Interceptor/AxiosInterceptor";
import { useDisclosure } from "@mantine/hooks";
import { isTokenExpired } from "../../Services/Utilities";
import { useThemeToggle } from "../../hooks/useThemeToggle";

const Header = () => {
  const [opened, { open, close }] = useDisclosure(false);
  const { isDark, toggleTheme } = useThemeToggle();
  const dispatch = useDispatch();
  const user = useSelector((state: any) => state.user);
  const token = useSelector((state: any) => state.jwt);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setupResponseInterceptor(navigate);
  }, [navigate]);

  useEffect(() => {
    if (token) {
      if (isTokenExpired(token)) {
        dispatch(removeJwt());
        dispatch(removeUser());
        return;
      }
      try {
        const decoded: any = jwtDecode(token);
        dispatch(setUser({ ...decoded, email: decoded.sub }));
      } catch {
        dispatch(removeJwt());
        dispatch(removeUser());
      }
    }
  }, [token, dispatch]);

  useEffect(() => {
    if (user?.profileId && token && !isTokenExpired(token)) {
      getProfile(user.profileId)
        .then((res) => dispatch(setProfile(res)))
        .catch(() => {});
    }
  }, [user?.profileId, token, dispatch]);

  const links = getNavLinks(user);

  if (location.pathname === "/signup" || location.pathname === "/login") {
    return null;
  }

  return (
    <header className="sticky top-0 z-40 w-full glass-card border-b border-mine-shaft-700/60 px-6 lg:px-10 h-20 flex justify-between items-center font-['poppins']">
      <Link to="/" className="flex gap-2 items-center group">
        <div className="p-2 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white force-white-text shadow-md group-hover:scale-105 transition">
          <IconAnchor className="h-5 w-5" stroke={2.4} />
        </div>
        <div className="xs-mx:hidden text-2xl font-bold tracking-tight bg-gradient-to-r from-indigo-500 to-cyan-500 bg-clip-text text-transparent">
          JobHook
        </div>
      </Link>

      <NavLinks />

      <div className="flex gap-3 items-center">
        <Tooltip label={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"} withArrow>
          <ActionIcon
            onClick={toggleTheme}
            variant="light"
            color="brightSun"
            size="lg"
            radius="xl"
            aria-label="Toggle color theme"
          >
            {isDark ? <IconSun size={19} stroke={1.8} /> : <IconMoon size={19} stroke={1.8} />}
          </ActionIcon>
        </Tooltip>

        {user ? (
          <ProfileMenu />
        ) : (
          <Link to="/login">
            <Button
              variant="gradient"
              gradient={{ from: "indigo", to: "violet", deg: 120 }}
              radius="xl"
              size="sm"
            >
              Login
            </Button>
          </Link>
        )}

        {user ? <NotiMenu /> : null}

        <Burger
          className="bs:hidden"
          opened={opened}
          onClick={open}
          aria-label="Toggle navigation"
        />

        <Drawer
          size="xs"
          zIndex={1000}
          overlayProps={{ backgroundOpacity: 0.65, blur: 6 }}
          styles={{
            content: { backgroundColor: "rgb(var(--ms-900))" },
            header: { backgroundColor: "rgb(var(--ms-900))", borderBottom: "1px solid var(--surface-border)" },
          }}
          position="right"
          opened={opened}
          onClose={close}
          closeButtonProps={{ icon: <IconX size={24} /> }}
          title={
            <span className="font-bold text-lg text-gold-400">Navigation</span>
          }
        >
          <div className="flex flex-col gap-3 px-2 pt-5">
            {links.map((link, index) => (
              <Link
                key={index}
                onClick={close}
                className={`text-base font-medium px-4 py-2.5 rounded-xl transition ${
                  location.pathname === "/" + link.url
                    ? "bg-gold-400/15 text-gold-400"
                    : "text-mine-shaft-200 hover:bg-mine-shaft-800 hover:text-gold-400"
                }`}
                to={`/${link.url}`}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </Drawer>
      </div>
    </header>
  );
};

export default Header;
