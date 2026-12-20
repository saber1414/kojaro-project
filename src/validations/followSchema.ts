import * as yup from "yup";

export const followSchema = yup.object().shape({
    targetId: yup
        .string()
        .trim()
        .required("شناسه هدف الزامی است"),
    targetType: yup
        .string()
        .trim()
        .required("نوع هدف الزامی است")
        .oneOf(["User", "Category"], "نوع هدف باید User یا Category باشد"),
});

export const unfollowSchema = followSchema; 