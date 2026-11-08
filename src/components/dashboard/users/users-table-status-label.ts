export const usersTableStatusLabel = (status: string) => {
  switch (status) {
    case 'ACTIVE':
      return 'active';
    case 'BLOCKED':
      return 'blocked';
    case 'PENDING':
      return 'pending';
    default:
      return 'inactive';
  }
};
