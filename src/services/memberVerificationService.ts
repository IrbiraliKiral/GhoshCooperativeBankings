import memberCodesData from '../../../user_data/member_codes.json';

export interface MemberCode {
  id: string;
  fullName: string;
  code: string;
}

/**
 * Verify member credentials (name and code)
 */
export function verifyMemberCredentials(fullName: string, code: string): { success: boolean; member?: MemberCode; message: string } {
  const normalizedName = fullName.trim().toLowerCase();
  const normalizedCode = code.trim().toUpperCase();

  const member = memberCodesData.members.find(
    m => m.fullName.toLowerCase() === normalizedName && m.code === normalizedCode
  );

  if (member) {
    return {
      success: true,
      member,
      message: 'Verification successful'
    };
  }

  return {
    success: false,
    message: 'Invalid name or code. Please try again.'
  };
}

/**
 * Check if a member exists by name (for verification page feedback)
 */
export function memberExists(fullName: string): boolean {
  const normalizedName = fullName.trim().toLowerCase();
  return memberCodesData.members.some(
    m => m.fullName.toLowerCase() === normalizedName
  );
}

/**
 * Get all member names for autocomplete/suggestions
 */
export function getAllMemberNames(): string[] {
  return memberCodesData.members.map(m => m.fullName);
}
