import React, { useState } from 'react';
import {
  Grid,
  Column,
  Tile,
  Heading,
  Button,
  TextInput,
  Toggle,
  Tabs,
  TabList,
  Tab,
  TabPanels,
  TabPanel,
  InlineNotification,
  RadioTile,
  TileGroup,
} from '@carbon/react';
import { Settings } from '@carbon/icons-react';
import { useTheme } from '../contexts/ThemeContext';
import './SettingsPage.scss';

const NOTIFICATION_OPTIONS = [
  { id: 'billing', label: 'Billing reminders', description: 'Get notified before a payment is due' },
  { id: 'claims', label: 'Claim updates', description: 'Status changes on your open claims' },
  { id: 'renewals', label: 'Policy renewals', description: 'Reminders when a policy is about to renew' },
  { id: 'marketing', label: 'Offers and news', description: 'Product updates and special offers' },
];

export default function SettingsPage() {
  const { isDark, setLightTheme, setDarkTheme } = useTheme();
  const [profile, setProfile] = useState({
    name: 'James Tymann',
    email: 'james.tymann@example.com',
    phone: '(555) 123-4567',
  });
  const [saved, setSaved] = useState(false);
  const [notifications, setNotifications] = useState({
    billing: true,
    claims: true,
    renewals: true,
    marketing: false,
  });

  const handleProfileChange = (field) => (e) => {
    setProfile((prev) => ({ ...prev, [field]: e.target.value }));
    setSaved(false);
  };

  const handleSave = (e) => {
    e.preventDefault();
    setSaved(true);
  };

  return (
    <Grid fullWidth className="settings-page">
      <Column lg={16} md={8} sm={4} className="page-header">
        <div className="header-text">
          <Settings size={32} className="page-icon" />
          <div>
            <Heading className="page-title">Settings</Heading>
            <p className="page-subtitle">Manage your profile, notifications, and appearance</p>
          </div>
        </div>
      </Column>

      <Column lg={16} md={8} sm={4}>
        <Tile className="data-tile">
          <Tabs>
            <TabList aria-label="Settings sections" contained>
              <Tab>Profile</Tab>
              <Tab>Notifications</Tab>
              <Tab>Appearance</Tab>
            </TabList>
            <TabPanels>
              <TabPanel>
                <form className="settings-form" onSubmit={handleSave}>
                  {saved && (
                    <InlineNotification
                      kind="success"
                      lowContrast
                      title="Profile saved"
                      subtitle="Your changes have been saved."
                      onCloseButtonClick={() => setSaved(false)}
                    />
                  )}
                  <TextInput id="profile-name" labelText="Full name" value={profile.name} onChange={handleProfileChange('name')} />
                  <TextInput id="profile-email" type="email" labelText="Email" value={profile.email} onChange={handleProfileChange('email')} />
                  <TextInput id="profile-phone" type="tel" labelText="Phone" value={profile.phone} onChange={handleProfileChange('phone')} />
                  <div>
                    <Button type="submit" kind="primary">Save changes</Button>
                  </div>
                </form>
              </TabPanel>

              <TabPanel>
                <div className="settings-form">
                  {NOTIFICATION_OPTIONS.map((opt) => (
                    <div key={opt.id} className="toggle-row">
                      <div className="toggle-text">
                        <span className="toggle-label">{opt.label}</span>
                        <span className="toggle-description">{opt.description}</span>
                      </div>
                      <Toggle
                        id={`notify-${opt.id}`}
                        labelText={opt.label}
                        hideLabel
                        labelA="Off"
                        labelB="On"
                        size="sm"
                        toggled={notifications[opt.id]}
                        onToggle={(value) => setNotifications((prev) => ({ ...prev, [opt.id]: value }))}
                      />
                    </div>
                  ))}
                </div>
              </TabPanel>

              <TabPanel>
                <div className="settings-form">
                  <TileGroup
                    legend="Theme"
                    name="appearance"
                    valueSelected={isDark ? 'dark' : 'light'}
                    onChange={(value) => (value === 'dark' ? setDarkTheme() : setLightTheme())}
                  >
                    <div className="theme-options">
                      <RadioTile id="theme-light" value="light">Light</RadioTile>
                      <RadioTile id="theme-dark" value="dark">Dark</RadioTile>
                    </div>
                  </TileGroup>
                </div>
              </TabPanel>
            </TabPanels>
          </Tabs>
        </Tile>
      </Column>
    </Grid>
  );
}
