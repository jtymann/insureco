import { Tag } from '@carbon/react';
import { getPortalStatusTagType } from '../../utils/statusTags';

export default function StatusTag({ status, size = 'md' }) {
  return (
    <Tag type={getPortalStatusTagType(status)} size={size}>
      {status}
    </Tag>
  );
}
