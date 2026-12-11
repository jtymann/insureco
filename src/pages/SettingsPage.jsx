import React, { useState } from 'react';
import {
  Grid,
  Column,
  Tabs,
  TabList,
  Tab,
  TabPanels,
  TabPanel,
  TextInput,
  Button,
  InlineNotification,
  Toggle,
  RadioButtonGroup,
  RadioButton,
} from '@carbon/react';
import { useTheme } from '../contexts/ThemeContext';
import './SettingsPage.scss';

export default function SettingsPage() {
  const { isDark, setLightTheme, setDarkTheme } = useTheme();
  const [profile, setProfile] = useState({ name: '', email: '', phone: '' });
  const [saved, setSaved] = useState(false);
  const [notifications, setNotifications] = useState({
    email: true,
    sms: false,
    claims: true,
    payments: true,
  });

  const handleProfileChange = (field) => (e) => {
    setSaved(false);
    setProfile((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    setSaved(true);
  };

  const toggleNotification = (key) => (checked) =>
    setNotifications((prev) => ({ ...prev, [key]: checked }));

  const notificationItems = [
    { key: 'email', label: 'Email notifications' },
    { key: 'sms', label: 'SMS notifications' },
    { key: 'claims', label: 'Claim updates' },
    { key: 'payments', label: 'Payment reminders' },
  ];

  return (
    <div className="settings-page">
      <Grid>
        <Column sm={4} md={8} lg={16}>
          <header className="settings-page__header">
            <h1 className="settings-page__title">Settings</h1>
            <p className="settings-page__subtitle">
              Manage your account preferences
            </p>
          </header>

          <Tabs>
            <TabList aria-label="Account settings sections">
              <Tab>Profile</Tab>
              <Tab>Notifications</Tab>
              <Tab>Appearance</Tab>
            </TabList>
            <TabPanels>
              <TabPanel>
                <form className="settings-page__panel" onSubmit={handleSave}>
                  {saved && (
                    <InlineNotification
                      kind="success"
                      lowContrast
                      title="Saved"
                      subtitle="Your profile has been updated."
                      onCloseButtonClick={() => setSaved(false)}
                    />
                  )}
                  <TextInput
                    id="settings-name"
                    labelText="Name"
                    value={profile.name}
                    onChange={handleProfileChange('name')}
                  />
                  <TextInput
                    id="settings-email"
                    type="email"
                    labelText="Email"
                    value={profile.email}
                    onChange={handleProfileChange('email')}
                  />
                  <TextInput
                    id="settings-phone"
                    type="tel"
                    labelText="Phone"
                    value={profile.phone}
                    onChange={handleProfileChange('phone')}
                  />
                  <Button type="submit">Save</Button>
                </form>
              </TabPanel>

              <TabPanel>
                <div className="settings-page__panel">
                  {notificationItems.map(({ key, label }) => (
                    <Toggle
                      key={key}
                      id={`settings-toggle-${key}`}
                      labelText={label}
                      labelA="Off"
                      labelB="On"
                      toggled={notifications[key]}
                      onToggle={toggleNotification(key)}
                    />
                  ))}
                </div>
              </TabPanel>

              <TabPanel>
                <div className="settings-page__panel">
                  <RadioButtonGroup
                    legendText="Theme"
                    name="settings-theme"
                    valueSelected={isDark ? 'dark' : 'light'}
                    onChange={(value) =>
                      value === 'dark' ? setDarkTheme() : setLightTheme()
                    }
                  >
                    <RadioButton id="settings-theme-light" labelText="Light" value="light" />
                    <RadioButton id="settings-theme-dark" labelText="Dark" value="dark" />
                  </RadioButtonGroup>
                </div>
              </TabPanel>
            </TabPanels>
          </Tabs>
        </Column>
      </Grid>
    </div>
  );
}
