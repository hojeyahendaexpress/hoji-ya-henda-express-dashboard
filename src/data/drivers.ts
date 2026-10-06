export type DriverStatus = 'active' | 'inactive' | 'blocked';

export interface Driver {
  id: string;
  name: string;
  avatar: string;
  identityNumber: string;
  phone: string;
  location: string;
  registration: string;
  status: DriverStatus;
  companyDriver: boolean;
}

export const drivers: Driver[] = [
  { id: 'driver-1', name: 'João Manuel', avatar: 'https://i.pravatar.cc/120?img=11', identityNumber: '005431278LA042', phone: '+244 923 456 789', location: 'Maianga, Luanda, Rua Kwame Nkrumah, nº 18', registration: 'LD-001-AO', status: 'active', companyDriver: true },
  { id: 'driver-2', name: 'Paulo António', avatar: 'https://i.pravatar.cc/120?img=12', identityNumber: '006782341LA042', phone: '+244 934 654 897', location: 'Talatona, Luanda, Condomínio Belas, bloco 3', registration: 'LD-002-AO', status: 'active', companyDriver: false },
  { id: 'driver-3', name: 'Mateus Francisco', avatar: 'https://i.pravatar.cc/120?img=13', identityNumber: '008915623LA042', phone: '+244 925 432 781', location: 'Viana, Luanda, Vila Flor, Rua 4', registration: 'LD-003-AO', status: 'inactive', companyDriver: true },
  { id: 'driver-4', name: 'Domingos Pedro', avatar: 'https://i.pravatar.cc/120?img=14', identityNumber: '007623154LA042', phone: '+244 931 876 543', location: 'Kilamba, Luanda, Centralidade, bloco K', registration: 'LD-004-AO', status: 'active', companyDriver: false },
  { id: 'driver-5', name: 'António Sebastião', avatar: 'https://i.pravatar.cc/120?img=15', identityNumber: '004512789LA042', phone: '+244 922 345 678', location: 'Samba, Luanda, Morro Bento, Rua 12', registration: 'LD-005-AO', status: 'blocked', companyDriver: true },
  { id: 'driver-6', name: 'Fernando José', avatar: 'https://i.pravatar.cc/120?img=16', identityNumber: '009876512LA042', phone: '+244 923 111 222', location: 'Cazenga, Luanda, Hoji ya Henda, zona 5', registration: 'LD-006-AO', status: 'active', companyDriver: false },
  { id: 'driver-7', name: 'Miguel Francisco', avatar: 'https://i.pravatar.cc/120?img=17', identityNumber: '001234567LA042', phone: '+244 934 222 333', location: 'Ingombota, Luanda, Mutamba, Rua Rainha Ginga', registration: 'LD-007-AO', status: 'active', companyDriver: true },
  { id: 'driver-8', name: 'Carlos Alberto', avatar: 'https://i.pravatar.cc/120?img=18', identityNumber: '003456781LA042', phone: '+244 925 333 444', location: 'Benfica, Luanda, Estrada principal, casa 24', registration: 'LD-008-AO', status: 'inactive', companyDriver: false },
  { id: 'driver-9', name: 'Manuel Domingos', avatar: 'https://i.pravatar.cc/120?img=19', identityNumber: '002345678LA042', phone: '+244 931 444 555', location: 'Sambizanga, Luanda, Bairro Operário, Rua 7', registration: 'LD-009-AO', status: 'active', companyDriver: true },
  { id: 'driver-10', name: 'José António', avatar: 'https://i.pravatar.cc/120?img=20', identityNumber: '008765432LA042', phone: '+244 923 555 666', location: 'Camama, Luanda, Nova Vida, Rua 20', registration: 'LD-010-AO', status: 'active', companyDriver: false },
  { id: 'driver-11', name: 'Pedro Miguel', avatar: 'https://i.pravatar.cc/120?img=21', identityNumber: '006543218LA042', phone: '+244 934 666 777', location: 'Rangel, Luanda, Terra Nova, Rua 3', registration: 'LD-011-AO', status: 'active', companyDriver: true },
  { id: 'driver-12', name: 'Francisco Luís', avatar: 'https://i.pravatar.cc/120?img=22', identityNumber: '007654321LA042', phone: '+244 925 777 888', location: 'Morro Bento, Luanda, Rua Direita, nº 9', registration: 'LD-012-AO', status: 'blocked', companyDriver: false },
];
