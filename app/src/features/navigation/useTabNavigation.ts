import { useNavigate } from 'react-router-dom';

export type TabKey = 'inicio' | 'aprender' | 'practicar' | 'farmacos' | 'perfil';

const TAB_ROUTES: Record<TabKey, string> = {
  inicio: '/inicio',
  aprender: '/aprender',
  practicar: '/practicar',
  farmacos: '/farmacologia',
  perfil: '/perfil'
};

export function useTabNavigation() {
  const navigate = useNavigate();

  const handleTabChange = (key: TabKey) => {
    const route = TAB_ROUTES[key];
    if (route) {
      navigate(route);
    }
  };

  return { handleTabChange };
}
