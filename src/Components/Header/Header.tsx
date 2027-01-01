import { Burger, Button, Drawer } from "@mantine/core";
import { IconAnchor, IconX } from "@tabler/icons-react";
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

const Header = () => {
  const [opened, { open, close }] = useDisclosure(false);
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
        .catch(() => {
          // Handled by axios interceptor if 401
        });
    }
  }, [user?.profileId, token, dispatch]);

  const links = getNavLinks(user);

  return location.pathname !== "/signup" && location.pathname !== "/login" ? (
    <div className="w-full bg-mine-shaft-950 px-6 text-white h-20 flex justify-between items-center font-['poppins']">
      <Link to="/" className="flex gap-1 items-center text-gold-400">
        <IconAnchor className="h-8 w-8" stroke={2.5} />
        <div className="xs-mx:hidden text-3xl font-semibold">JobHook</div>
      </Link>
      <NavLinks />
      <div className="flex gap-3 items-center">
        {user ? (
          <ProfileMenu />
        ) : (
          <Link to="/login">
            <Button variant="subtle" color="brightSun.4">Login</Button>
          </Link>
        )}
        {user ? <NotiMenu /> : null}
        <Burger className="bs:hidden" opened={opened} onClick={open} aria-label="Toggle navigation" />
        <Drawer
          size="xs"
          overlayProps={{ backgroundOpacity: 0.5, blur: 4 }}
          position="right"
          opened={opened}
          onClose={close}
          closeButtonProps={{ icon: <IconX size={30} /> }}
        >
          <div className="flex flex-col gap-6 items-center">
            {links.map((link, index) => (
              <div key={index} className="h-full flex items-center">
                <Link onClick={close} className="hover:text-gold-400 text-xl" to={`/${link.url}`}>
                  {link.name}
                </Link>
              </div>
            ))}
          </div>
        </Drawer>
      </div>
    </div>
  ) : null;
};

export default Header;
