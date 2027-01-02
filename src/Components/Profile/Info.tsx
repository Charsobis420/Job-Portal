import { useState } from "react";
import fields from "../../Data/Profile";
import { IconBriefcase, IconCheck, IconMapPin, IconPencil, IconX } from "@tabler/icons-react";
import { ActionIcon, NumberInput } from "@mantine/core";
import SelectInput from "./SelectInput";
import { useForm } from "@mantine/form";
import { useDispatch, useSelector } from "react-redux";
import { changeProfile } from "../../Slices/ProfileSlice";
import { successNotification } from "../../Services/NotificationService";
import { useMediaQuery } from "@mantine/hooks";

const Info = () => {
    const select = fields;
    const dispatch = useDispatch();
    const user = useSelector((state: any) => state.user);
    const matches = useMediaQuery('(max-width: 475px)');
    const profile = useSelector((state: any) => state.profile);
    const [edit, setEdit] = useState(false);

    const form = useForm({
        mode: 'controlled',
        initialValues: { jobTitle: '', company: '', location: '', totalExp: 0 },
    });

    const handleClick = () => {
        if (!edit) {
            setEdit(true);
            form.setValues({
                jobTitle: profile.jobTitle || '',
                company: profile.company || '',
                location: profile.location || '',
                totalExp: profile.totalExp ?? 0,
            });
        } else {
            setEdit(false);
        }
    };

    const handleSave = () => {
        setEdit(false);
        dispatch(changeProfile({ ...profile, ...form.getValues() }));
        successNotification("Success", "Profile updated successfully");
    };

    const roleLine = [profile?.jobTitle, profile?.company].filter(Boolean).join(" • ");

    return (
        <>
            <div className="text-3xl xs-mx:text-2xl font-bold text-mine-shaft-100 flex justify-between items-center">
                <h1 className="text-3xl xs-mx:text-2xl font-bold m-0 text-mine-shaft-100">{user?.name || profile?.name}</h1>
                <div className="flex gap-1">
                    {edit && (
                        <ActionIcon onClick={handleSave} size={matches ? "md" : "lg"} color="teal" variant="light" aria-label="Save profile info">
                            <IconCheck className="h-4/5 w-4/5" />
                        </ActionIcon>
                    )}
                    <ActionIcon onClick={handleClick} size={matches ? "md" : "lg"} color={edit ? "red" : "brightSun"} variant="light" aria-label={edit ? "Cancel editing profile info" : "Edit profile info"}>
                        {edit ? <IconX className="h-4/5 w-4/5" /> : <IconPencil className="h-4/5 w-4/5" />}
                    </ActionIcon>
                </div>
            </div>
            {edit ? (
                <>
                    <div className="flex gap-10 md-mx:gap-5 [&>*]:w-1/2 xs-mx:[&>*]:w-full xs-mx:flex-wrap my-3">
                        <SelectInput form={form} name="jobTitle" {...select[0]} />
                        <SelectInput form={form} name="company" {...select[1]} />
                    </div>
                    <div className="flex gap-10 md-mx:gap-5 [&>*]:w-1/2 xs-mx:[&>*]:w-full xs-mx:flex-wrap my-3">
                        <SelectInput form={form} name="location" {...select[2]} />
                        <NumberInput label="Experience (Years)" hideControls clampBehavior="strict" min={0} max={50} {...form.getInputProps('totalExp')} />
                    </div>
                </>
            ) : (
                <div className="flex flex-col gap-1.5 mt-2">
                    {roleLine ? (
                        <div className="text-lg flex gap-2 items-center text-mine-shaft-200 xs-mx:text-base">
                            <IconBriefcase className="h-5 w-5 text-gold-400" stroke={1.6} /> {roleLine}
                        </div>
                    ) : (
                        <div className="text-sm text-mine-shaft-400 italic">Add your current role and company</div>
                    )}
                    {profile?.location && (
                        <div className="text-base xs-mx:text-sm flex gap-2 items-center text-mine-shaft-300">
                            <IconMapPin className="h-5 w-5 text-gold-400" stroke={1.6} /> {profile.location}
                        </div>
                    )}
                    <div className="text-base xs-mx:text-sm flex gap-2 items-center text-mine-shaft-300">
                        <IconBriefcase className="h-5 w-5 text-gold-400" stroke={1.6} /> Experience: {profile?.totalExp ?? 0} Years
                    </div>
                </div>
            )}
        </>
    );
};

export default Info;
