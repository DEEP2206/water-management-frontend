import { MainLayout } from "@/common/layout";
import { MyPropertiesView } from "@/modules/water-tax";

export default function PropertiesPage() {
  return (
    <MainLayout activeNavId="properties">
      <MyPropertiesView />
    </MainLayout>
  );
}
