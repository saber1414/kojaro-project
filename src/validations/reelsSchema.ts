import * as yup from "yup";

export const reelsShcema = yup.object().shape({
    title: yup
        .string()
        .trim()
        .min(5, "حداقل 5 کاراکتر")
        .max(200)
        .required("عنوان الزامی می باشد"),
    reels: yup
        .string()
        .required("ریلز الزامی می باشد")
});

export const updatedReelsShcema = reelsShcema.partial();