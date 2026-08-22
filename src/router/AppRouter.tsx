import { createBrowserRouter, RouterProvider } from "react-router";
import HomeLayout from "../layouts/HomeLayout";
import ComponentLayout from "../layouts/ComponentLayout";
import HomePage from "../pages/HomePage";
import ButtonPage from "../pages/components/ButtonPage";
import CardPage from "@/pages/components/CardPage";
import ModalPage from "@/pages/components/ModalPage";
import InputPage from "@/pages/components/InputPage";
import NavbarPage from "@/pages/components/NavbarPage";
import CarouselPage from "@/pages/components/CarouselPage";
import TooltipPage from "@/pages/components/TooltipPage";
import LayoutPage from "@/pages/components/LayoutPage";
import DatePickerPage from "@/pages/components/DatePickerPage";
import TextFieldPage from "@/pages/components/TextFieldPage";
import SelectPage from "@/pages/components/SelectPage";
import TogglePage from "@/pages/components/TogglePage";
import SliderPage from "@/pages/components/SliderPage";

const AppRouter = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <HomeLayout />,
      children: [
        {
          index: true,
          element: <HomePage />,
        },
        {
          path: "components",
          element: <ComponentLayout />,
          children: [
            {
              path: "button",
              element: <ButtonPage />,
            },
            {
              path: "card",
              element: <CardPage />,
            },
            {
              path: "modal",
              element: <ModalPage />,
            },
            {
              path: "input",
              element: <InputPage />,
            },
            {
              path: "textfield",
              element: <TextFieldPage />,
            },
            {
              path: "select",
              element: <SelectPage />,
            },
            {
              path: "toggle",
              element: <TogglePage />,
            },
            {
              path: "slider",
              element: <SliderPage />,
            },
            {
              path: "navbar",
              element: <NavbarPage />,
            },
            {
              path: "carousel",
              element: <CarouselPage />,
            },
            {
              path: "tooltip",
              element: <TooltipPage />,
            },
            {
              path: "layout",
              element: <LayoutPage />,
            },
            {
              path: "datepicker",
              element: <DatePickerPage />,
            },
          ],
        },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
};

export default AppRouter;
